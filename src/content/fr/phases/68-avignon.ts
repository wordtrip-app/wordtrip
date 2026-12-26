import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 68: Avignon. The festival: theatre, acting and stage fright.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:18'].boss

export const phase68: Phase = {
  id: 'fr:b2:18',
  number: 68,
  cefr: 'B2',
  city: 'Avignon',
  region: 'França',
  arrival: 'As paredes têm mais cartazes que tijolos. Um rei almoça um sanduíche, uma árvore fuma na esquina, e ninguém estranha. O micro-ônibus é confundido com um cenário e recebe aplausos.',
  senses: [
    s('incarner', 'verb', {
      definition: 'jouer un personnage comme si on était lui',
      definitionPt: 'representar um personagem como se fosse ele',
      translationPt: 'encarnar, interpretar', english: 'to embody', topics: ['hobbies', 'actions'],
      examples: [
        x("Il ____ une porte, avec beaucoup d'émotion.", 'incarne', 'Ele interpreta uma porta, com muita emoção.'),
        x("Elle a ____ Jeanne d'Arc dans un garage.", 'incarné', "Ela encarnou Joana d'Arc numa garagem.", 'pc'),
        x("On m'a demandé d'____ un arbre muet.", 'incarner', 'Pediram que eu interpretasse uma árvore muda.', 'inf'),
      ],
      explanation: {
        lead: 'Tem **carne** dentro: dar carne ao personagem.',
        blocks: [
          block('O outro sentido', 'Unha!', [
            ['un ongle **incarné**', 'uma unha encravada'],
          ]),
        ],
      },
    }),
    s('déclamer', 'verb', {
      definition: "dire un texte à voix haute, avec beaucoup d'effet",
      definitionPt: 'dizer um texto em voz alta, com muito efeito',
      translationPt: 'declamar', english: 'to declaim', topics: ['hobbies', 'communication'],
      examples: [
        x('Il ____ le menu comme du Racine.', 'déclame', 'Ele declama o cardápio como se fosse Racine.'),
        x('Elle a ____ sa liste de courses.', 'déclamé', 'Ela declamou a lista de compras.', 'pc'),
        x('Arrête de ____, le bébé dort.', 'déclamer', 'Pare de declamar, o bebê está dormindo.', 'inf'),
      ],
      explanation: {
        lead: 'Mais sério que **réciter**, que é só dizer de cor.',
        blocks: [
          block('De cor', 'Como na escola.', [
            ['**réciter** un poème', 'recitar um poema'],
          ]),
        ],
      },
    }),
    s('se maquiller', 'verb', {
      definition: 'se mettre de la couleur sur le visage',
      definitionPt: 'pôr cor no rosto',
      translationPt: 'maquiar-se', english: 'to put on makeup', topics: ['clothes', 'actions'],
      examples: [
        x('Le roi se ____ dans le rétroviseur.', 'maquille', 'O rei se maquia no retrovisor.'),
        x("Elle s'est ____ dans le train.", 'maquillée', 'Ela se maquiou no trem.', 'pc'),
        x('Il apprend à se ____ en vieillard.', 'maquiller', 'Ele aprende a se maquiar de velho.', 'inf'),
      ],
      explanation: {
        lead: '**Maquiller** também é disfarçar: **maquiller un crime**.',
        blocks: [
          block('O disfarce', 'Assunto de detetive.', [
            ['**maquiller** les preuves', 'adulterar as provas'],
          ]),
        ],
      },
    }),
    s('cardinal', 'noun', {
      definition: "homme d'Église en rouge qui élit le pape",
      definitionPt: 'homem da Igreja de vermelho que elege o papa',
      translationPt: 'cardeal', english: 'cardinal', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ achète des glaces pour tous.', 'cardinal', 'O cardeal compra sorvete para todos.'),
        x('Un faux ____ distribue des tracts.', 'cardinal', 'Um falso cardeal distribui panfletos.'),
        x('Les ____ votent en secret.', 'cardinaux', 'Os cardeais votam em segredo.'),
      ],
      explanation: {
        lead: 'Plural **-aux**. O vilão dos mosqueteiros é um deles: **Richelieu**. Você o verá em breve...',
        blocks: [
          block('Na bússola', 'Norte, sul, leste, oeste.', [
            ['les points **cardinaux**', 'os pontos cardeais'],
          ]),
        ],
      },
    }),
    s('tiare', 'noun', {
      definition: 'couronne haute que portait le pape',
      definitionPt: 'coroa alta que o papa usava',
      translationPt: 'tiara papal', english: 'papal tiara', gender: 'f', topics: ['clothes'],
      examples: [
        x('La ____ ne passe pas sous la porte.', 'tiare', 'A tiara não passa debaixo da porta.'),
        x('Une ____ en carton doré, très convaincante.', 'tiare', 'Uma tiara de papelão dourado, muito convincente.'),
        x('Trois ____ pour un seul acteur.', 'tiares', 'Três tiaras para um só ator.'),
      ],
      explanation: {
        lead: 'A tiarinha de princesa é **un diadème**. **Le tiaré**, com acento, é a flor do Taiti.',
        blocks: [
          block('De princesa', 'Para a sobrinha.', [
            ['un **diadème** en plastique', 'uma tiarinha de plástico'],
          ]),
        ],
      },
    }),
    s('schisme', 'noun', {
      definition: 'séparation grave dans une religion ou un groupe',
      definitionPt: 'separação grave numa religião ou grupo',
      translationPt: 'cisma', english: 'schism', gender: 'm', topics: ['people'],
      examples: [
        x('Le grand ____ : deux papes, puis trois.', 'schisme', 'O grande cisma: dois papas, depois três.'),
        x('Un ____ entre partisans du sucré et du salé.', 'schisme', 'Um cisma entre os partidários do doce e os do salgado.'),
        x('Ces ____ commencent toujours par une réunion.', 'schismes', 'Esses cismas sempre começam com uma reunião.'),
      ],
      explanation: {
        lead: '"sch" soa "ch", e o fim é "-ism": "chism".',
        blocks: [
          block('O mesmo "-isme"', 'Sem "z".', [
            ['le tour**isme**', 'o turismo'],
          ]),
        ],
      },
    }),
    s('rôle', 'noun', {
      definition: 'personnage joué par un acteur',
      definitionPt: 'personagem representado por um ator',
      translationPt: 'papel', english: 'role', gender: 'm', topics: ['hobbies', 'work'],
      examples: [
        x('Le ____ principal est pour le chat.', 'rôle', 'O papel principal é do gato.'),
        x('Il a eu un ____ sans une parole.', 'rôle', 'Ele ganhou um papel sem uma fala.', 'pc'),
        x('Elle change de ____ comme de chaussettes.', 'rôle', 'Ela troca de papel como de meia.'),
      ],
      explanation: {
        lead: 'Era um rolo de papel com as falas. **À tour de rôle**: um de cada vez.',
        blocks: [
          block('Um de cada vez', 'Na louça também.', [
            ['à tour de **rôle**', 'em rodízio'],
          ]),
        ],
      },
    }),
    s('réplique', 'noun', {
      definition: "phrase qu'un acteur répond à un autre ; aussi, copie",
      definitionPt: 'frase que um ator responde a outro; também, cópia',
      translationPt: 'fala, réplica', english: 'line, replica', gender: 'f', topics: ['hobbies', 'communication'],
      examples: [
        x("J'ai oublié ma ____, j'ai toussé.", 'réplique', 'Esqueci a minha fala e tossi.', 'pc'),
        x('Sa ____ culte : « Le train est parti. »', 'réplique', 'A fala clássica dele: "O trem já partiu."'),
        x('Une ____ du pont en sucre.', 'réplique', 'Uma réplica da ponte em açúcar.'),
      ],
      explanation: {
        lead: '**Donner la réplique**: contracenar. Depois do terremoto, **une réplique** é um tremor secundário.',
        blocks: [
          block('Contracenar', 'O sonho do novato.', [
            ['donner la **réplique**', 'contracenar'],
          ]),
        ],
      },
    }),
    s('tirade', 'noun', {
      definition: 'long texte dit par un seul acteur',
      definitionPt: 'texto longo dito por um só ator',
      translationPt: 'tirada, monólogo longo', english: 'tirade', gender: 'f', topics: ['hobbies', 'communication'],
      examples: [
        x('La ____ du nez, dans Cyrano, est géniale.', 'tirade', 'A tirada do nariz, em Cyrano, é genial.'),
        x('Une ____ de dix minutes sans respirer.', 'tirade', 'Uma tirada de dez minutos sem respirar.'),
        x('Ses ____ sur le stationnement sont célèbres.', 'tirades', 'Os discursos dele sobre estacionamento são famosos.'),
      ],
      explanation: {
        lead: 'A mais famosa: Cyrano faz vinte piadas com o próprio nariz.',
        blocks: [
          block('Cyrano', 'Decore e brilhe.', [
            ["c'est un roc, c'est un **pic** !", 'é uma rocha, é um pico!'],
          ]),
        ],
      },
    }),
    s('comédien', 'noun', {
      definition: 'acteur, surtout de théâtre',
      definitionPt: 'ator, principalmente de teatro',
      translationPt: 'ator', english: 'actor', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('Ce ____ meurt très bien.', 'comédien', 'Esse ator morre muito bem.'),
        x("Une ____ répète dans l'ascenseur.", 'comédienne', 'Uma atriz ensaia no elevador.'),
        x('Les ____ dînent à une heure du matin.', 'comédiens', 'Os atores jantam à uma da manhã.'),
      ],
      explanation: {
        lead: 'Falso amigo: ele também faz chorar! O que faz piada é **un humoriste**.',
        blocks: [
          block('Fingido', 'Em casa, com o filho.', [
            ['arrête ta **comédie** !', 'pare com esse teatro!'],
          ]),
        ],
      },
    }),
    s('metteur en scène', 'noun', {
      definition: 'personne qui dirige les acteurs',
      definitionPt: 'pessoa que dirige os atores',
      translationPt: 'diretor', english: 'director', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('Le ____ veut une vraie vache.', 'metteur en scène', 'O diretor quer uma vaca de verdade.'),
        x('Notre ____ pleure à chaque répétition.', 'metteur en scène', 'O nosso diretor chora em todos os ensaios.'),
        x('Deux ____, trois fins.', 'metteurs en scène', 'Dois diretores, três finais.'),
      ],
      explanation: {
        lead: '"O que põe em cena". No cinema: **un réalisateur**.',
        blocks: [
          block('O trabalho dele', 'Assina no cartaz.', [
            ['la **mise** en scène', 'a direção, a encenação'],
          ]),
        ],
      },
    }),
    s('acte', 'noun', {
      definition: "partie d'une pièce ; aussi, action",
      definitionPt: 'parte de uma peça; também, ação',
      translationPt: 'ato', english: 'act', gender: 'm', topics: ['hobbies', 'actions'],
      examples: [
        x('Au troisième ____, tout le monde meurt.', 'acte', 'No terceiro ato, todo mundo morre.'),
        x('Un ____ courageux : applaudir seul.', 'acte', 'Um ato corajoso: aplaudir sozinho.'),
        x('Cinq ____, et une chaise en bois.', 'actes', 'Cinco atos, e uma cadeira de madeira.'),
      ],
      explanation: {
        lead: 'Na certidão também: **un acte de naissance**.',
        blocks: [
          block('Na repartição', 'Leve duas cópias.', [
            ['un **acte** de naissance', 'uma certidão de nascimento'],
          ]),
        ],
      },
    }),
    s('tragédie', 'noun', {
      definition: 'pièce qui finit très mal',
      definitionPt: 'peça que acaba muito mal',
      translationPt: 'tragédia', english: 'tragedy', gender: 'f', topics: ['hobbies', 'feelings'],
      antonym: ['comédie', 'comédia'],
      examples: [
        x('Une ____ grecque, sans entracte.', 'tragédie', 'Uma tragédia grega, sem intervalo.'),
        x('Le café est froid, quelle ____ !', 'tragédie', 'O café está frio, que tragédia!'),
        x('Racine a écrit douze ____, ou presque.', 'tragédies', 'Racine escreveu doze tragédias, ou quase.', 'pc'),
      ],
      explanation: {
        lead: 'Do grego "canto do bode". Sério!',
        blocks: [
          block('Exagero', 'Muito usado em casa.', [
            ["ce n'est pas une **tragédie** !", 'não é o fim do mundo!'],
          ]),
        ],
      },
    }),
    s('comédie', 'noun', {
      definition: 'pièce qui fait rire ; aussi, faux sentiments',
      definitionPt: 'peça que faz rir; também, sentimentos falsos',
      translationPt: 'comédia, fingimento', english: 'comedy', gender: 'f', topics: ['hobbies'],
      antonym: ['tragédie', 'tragédia'],
      examples: [
        x('Une ____ où personne ne sort du placard.', 'comédie', 'Uma comédia em que ninguém sai do armário.'),
        x("Il n'a pas mal, c'est de la ____ !", 'comédie', 'Ele não está com dor, é fingimento!'),
        x("Les ____ de Molière n'ont pas pris une ride.", 'comédies', 'As comédias de Molière não envelheceram nada.', 'pc'),
      ],
      explanation: {
        lead: '**La Comédie-Française**, em Paris, é a casa de Molière.',
        blocks: [
          block('Musical', 'Com sapateado.', [
            ['une **comédie** musicale', 'um musical'],
          ]),
        ],
      },
    }),
    s('farce', 'noun', {
      definition: 'petite pièce comique ; aussi, blague ; aussi, viande hachée dans un plat',
      definitionPt: 'pequena peça cômica; também, pegadinha; também, recheio de carne',
      translationPt: 'farsa, pegadinha, recheio', english: 'farce, prank, stuffing', gender: 'f', topics: ['hobbies', 'food'],
      examples: [
        x('Une ____ du Moyen Âge : tout le monde se tape.', 'farce', 'Uma farsa da Idade Média: todo mundo se bate.'),
        x('On a fait une ____ au chauffeur.', 'farce', 'Fizemos uma pegadinha com o motorista.', 'pc'),
        x('La ____ de mamie contient des châtaignes.', 'farce', 'O recheio da vovó leva castanhas.'),
      ],
      explanation: {
        lead: 'A peça curta era o "recheio" entre duas peças sérias. Daí o nome!',
        blocks: [
          block('Recheado', 'Na cozinha.', [
            ['des tomates **farcies**', 'tomates recheados'],
          ]),
        ],
      },
    }),
    s('décor', 'noun', {
      definition: 'ce qui représente le lieu sur une scène',
      definitionPt: 'o que representa o lugar num palco',
      translationPt: 'cenário', english: 'set', gender: 'm', topics: ['hobbies', 'descriptions'],
      examples: [
        x("Le ____ s'écroule, le public applaudit.", 'décor', 'O cenário desaba, o público aplaude.'),
        x('Un ____ fait de cartons de pizza.', 'décor', 'Um cenário feito de caixas de pizza.'),
        x('Trois ____ dans une seule valise.', 'décors', 'Três cenários numa só mala.'),
      ],
      explanation: {
        lead: "**L'envers du décor**: os bastidores, o que não se vê.",
        blocks: [
          block('Os bastidores', 'A verdade do hotel de luxo.', [
            ["l'envers du **décor**", 'o outro lado da história'],
          ]),
        ],
      },
    }),
    s('maquillage', 'noun', {
      definition: 'produits de couleur pour le visage',
      definitionPt: 'produtos de cor para o rosto',
      translationPt: 'maquiagem', english: 'makeup', gender: 'm', topics: ['clothes'],
      examples: [
        x('Sans ____, le vampire vend des assurances.', 'maquillage', 'Sem maquiagem, o vampiro vende seguros.'),
        x("Son ____ a coulé dès l'acte un.", 'maquillage', 'A maquiagem dela borrou já no primeiro ato.', 'pc'),
        x('Une heure de ____ pour paraître fatigué.', 'maquillage', 'Uma hora de maquiagem para parecer cansado.'),
      ],
      explanation: {
        lead: 'Entre amigas: **le make-up**. Tirar é **se démaquiller**.',
        blocks: [
          block('Antes de dormir', 'Com preguiça e tudo.', [
            ['se **démaquiller**', 'tirar a maquiagem'],
          ]),
        ],
      },
    }),
    s('perruque', 'noun', {
      definition: "faux cheveux qu'on met sur la tête",
      definitionPt: 'cabelo falso que se põe na cabeça',
      translationPt: 'peruca', english: 'wig', gender: 'f', topics: ['clothes'],
      examples: [
        x('La ____ est restée sur le chapeau.', 'perruque', 'A peruca ficou presa no chapéu.', 'pc'),
        x('Sous sa ____, il cache ses notes.', 'perruque', 'Debaixo da peruca, ele esconde a cola.'),
        x('Des ____ Louis XIV à dix euros.', 'perruques', 'Perucas Luís XIV por dez euros.'),
      ],
      explanation: {
        lead: 'Luís XIV usava porque estava ficando careca. E a corte inteira copiou!',
        blocks: [
          block('Careca', 'Sem segredo.', [
            ['il est **chauve**', 'ele é careca'],
          ]),
        ],
      },
    }),
    s('loge', 'noun', {
      definition: "petite pièce où l'acteur se prépare",
      definitionPt: 'salinha onde o ator se prepara',
      translationPt: 'camarim, camarote', english: 'dressing room', gender: 'f', topics: ['hobbies', 'home'],
      examples: [
        x('Sa ____ est aussi la cuisine du théâtre.', 'loge', 'O camarim dele é também a cozinha do teatro.'),
        x('Des fleurs dans la ____ numéro trois.', 'loge', 'Flores no camarim número três.'),
        x('Les ____ sentent la laque et la peur.', 'loges', 'Os camarins cheiram a laquê e medo.'),
      ],
      explanation: {
        lead: 'Também o camarote e a portaria do zelador. **Être aux premières loges**: assistir de camarote.',
        blocks: [
          block('De camarote', 'Quando os vizinhos brigam.', [
            ['être aux premières **loges**', 'ver de camarote'],
          ]),
        ],
      },
    }),
    s('projecteur', 'noun', {
      definition: 'lampe très forte ; aussi, appareil pour montrer un film',
      definitionPt: 'lâmpada muito forte; também, aparelho para mostrar um filme',
      translationPt: 'refletor, projetor', english: 'spotlight, projector', gender: 'm', topics: ['hobbies', 'home'],
      examples: [
        x('Le ____ suit la mauvaise personne.', 'projecteur', 'O refletor segue a pessoa errada.'),
        x('Un ____ a sauté au moment du baiser.', 'projecteur', 'Um refletor queimou na hora do beijo.', 'pc'),
        x('Sous les ____, il fait quarante degrés.', 'projecteurs', 'Debaixo dos refletores faz quarenta graus.'),
      ],
      explanation: {
        lead: '**Être sous les projecteurs**: estar em evidência.',
        blocks: [
          block('Em evidência', 'Para o bem ou para o mal.', [
            ['sous les feux des **projecteurs**', 'no centro das atenções'],
          ]),
        ],
      },
    }),
    s('trac', 'noun', {
      definition: 'peur avant de parler ou de jouer en public',
      definitionPt: 'medo antes de falar ou de se apresentar em público',
      translationPt: 'medo do palco, frio na barriga', english: 'stage fright', gender: 'm', topics: ['feelings'],
      examples: [
        x('Le ____ arrive cinq minutes avant le public.', 'trac', 'O frio na barriga chega cinco minutos antes do público.'),
        x('Même après trente ans, il a le ____.', 'trac', 'Mesmo depois de trinta anos, ele tem medo do palco.'),
        x('Contre le ____, elle mange une banane.', 'trac', 'Contra o frio na barriga, ela come uma banana.'),
      ],
      explanation: {
        lead: 'Sarah Bernhardt a uma novata sem medo: "não se preocupe, vem com o talento!".',
        blocks: [
          block('Também no exame', 'Você já conhece.', [
            ["j'ai le **trac**", 'estou com frio na barriga'],
          ]),
        ],
      },
    }),
    s('trou de mémoire', 'noun', {
      definition: "oubli soudain de ce qu'on voulait dire",
      definitionPt: 'esquecimento repentino do que se queria dizer',
      translationPt: 'branco', english: 'memory blank', gender: 'm', topics: ['communication'],
      examples: [
        x('Un ____ en plein Shakespeare.', 'trou de mémoire', 'Um branco no meio de Shakespeare.'),
        x("Pas de panique, c'est un ____.", 'trou de mémoire', 'Sem pânico, é um branco.'),
        x('Ses ____ sont devenus son style.', 'trous de mémoire', 'Os brancos dele viraram o seu estilo.', 'pc'),
      ],
      explanation: {
        lead: 'O nosso é um branco; o deles, um buraco. O ator diz só **un trou**.',
        blocks: [
          block('Em cena', 'Pânico em duas palavras.', [
            ["j'ai un **trou** !", 'deu branco!'],
          ]),
        ],
      },
    }),
    s('souffleur', 'noun', {
      definition: 'personne cachée qui aide les acteurs à se rappeler le texte',
      definitionPt: 'pessoa escondida que ajuda os atores a lembrar o texto',
      translationPt: 'ponto', english: 'prompter', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('Le ____ ronfle, on est perdus.', 'souffleur', 'O ponto está roncando, estamos perdidos.'),
        x('Une ____ connaît toute la pièce par cœur.', 'souffleuse', 'Uma ponto sabe a peça inteira de cor.'),
        x('Les ____ ne saluent jamais.', 'souffleurs', 'Os pontos nunca agradecem os aplausos.'),
      ],
      explanation: {
        lead: 'De **souffler**, soprar a resposta. Em prova, é proibido!',
        blocks: [
          block('Na prova', 'O professor ouviu.', [
            ['ne **souffle** pas la réponse !', 'não sopre a resposta!'],
          ]),
        ],
      },
    }),
    s('représentation', 'noun', {
      definition: 'fait de jouer une pièce devant le public',
      definitionPt: 'ato de apresentar uma peça diante do público',
      translationPt: 'apresentação, espetáculo', english: 'performance', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La dernière ____ est gratuite pour les chiens.', 'représentation', 'A última apresentação é grátis para os cachorros.'),
        x('Une ____ à minuit, dans une église.', 'représentation', 'Uma apresentação à meia-noite, numa igreja.'),
        x('Deux cents ____, et toujours le même rhume.', 'représentations', 'Duzentas apresentações, e sempre o mesmo resfriado.'),
      ],
      explanation: {
        lead: 'No cinema é **une séance**; no teatro, **une représentation**.',
        blocks: [
          block('No cinema', 'Com pipoca.', [
            ['la **séance** de vingt heures', 'a sessão das oito', 'la seɑ̃s də vɛ̃t‿œʁ'],
          ]),
        ],
      },
    }),
    s('entracte', 'noun', {
      definition: "pause au milieu d'un spectacle",
      definitionPt: 'pausa no meio de um espetáculo',
      translationPt: 'intervalo', english: 'intermission', gender: 'm', topics: ['hobbies', 'time'],
      examples: [
        x("À l'____, la moitié de la salle s'enfuit.", 'entracte', 'No intervalo, metade da plateia foge.'),
        x('Un ____ de quinze minutes, une queue de vingt.', 'entracte', 'Um intervalo de quinze minutos, uma fila de vinte.'),
        x("Il embrasse la caissière pendant l'____.", 'entracte', 'Ele beija a caixa durante o intervalo.'),
      ],
      explanation: {
        lead: '**Entre** + **acte**. No futebol você viu: **la mi-temps**.',
        blocks: [
          block('No bar', 'Corra.', [
            ["un verre à l'**entracte**", 'uma taça no intervalo'],
          ]),
        ],
      },
    }),
    s('bouleversant', 'adjective', {
      definition: 'qui donne une émotion très forte',
      definitionPt: 'que dá uma emoção muito forte',
      translationPt: 'comovente', english: 'deeply moving', topics: ['descriptions', 'feelings'],
      examples: [
        x("Une fin ____, j'ai mouillé mon écharpe.", 'bouleversante', 'Um final comovente, molhei o meu cachecol.'),
        x('Un silence ____, puis un téléphone.', 'bouleversant', 'Um silêncio comovente, depois um celular.'),
        x('Des lettres ____ lues à la bougie.', 'bouleversantes', 'Cartas comoventes lidas à luz de velas.'),
      ],
      explanation: {
        lead: 'De **bouleverser**, virar de cabeça para baixo, como uma bola: **boule**.',
        blocks: [
          block('Você depois', 'Lenço, por favor.', [
            ['je suis **bouleversé**', 'estou abalado'],
          ]),
        ],
      },
    }),
    s('spontané', 'adjective', {
      definition: 'qui vient sans réfléchir ni préparer',
      definitionPt: 'que vem sem pensar nem preparar',
      translationPt: 'espontâneo', english: 'spontaneous', topics: ['descriptions', 'people'],
      antonym: ['calculé', 'calculado'],
      examples: [
        x('Un rire ____ au mauvais moment.', 'spontané', 'Um riso espontâneo na hora errada.'),
        x("Une question ____ d'une dame du premier rang.", 'spontanée', 'Uma pergunta espontânea de uma senhora da primeira fila.'),
        x("Des applaudissements ____, payés d'avance.", 'spontanés', 'Aplausos espontâneos, pagos adiantado.'),
      ],
      explanation: {
        lead: 'Mandar currículo sem vaga aberta: **une candidature spontanée**.',
        blocks: [
          block('No emprego', 'Tente a sorte.', [
            ['une candidature **spontanée**', 'um currículo espontâneo'],
          ]),
        ],
      },
    }),
    s('expressif', 'adjective', {
      definition: 'qui montre bien les émotions',
      definitionPt: 'que mostra bem as emoções',
      translationPt: 'expressivo', english: 'expressive', topics: ['descriptions', 'feelings'],
      antonym: ['froid', 'frio'],
      examples: [
        x('Un visage ____, même au téléphone.', 'expressif', 'Um rosto expressivo, até ao telefone.'),
        x('Des mains très ____ : il est de Marseille.', 'expressives', 'Mãos muito expressivas: ele é de Marselha.'),
        x('Ton silence est ____.', 'expressif', 'O seu silêncio é expressivo.'),
      ],
      explanation: {
        lead: '**-if**, **-ive**: **actif, active**; **sportif, sportive**.',
        blocks: [
          block('-if, -ive', 'A troca de sempre.', [
            ['elle est **sportive**', 'ela é esportiva'],
          ]),
        ],
      },
    }),
    s('théâtral', 'adjective', {
      definition: 'qui concerne la scène ; aussi, exagéré',
      definitionPt: 'que diz respeito ao palco; também, exagerado',
      translationPt: 'teatral', english: 'theatrical', topics: ['descriptions', 'hobbies'],
      examples: [
        x('Un geste ____ pour appeler le serveur.', 'théâtral', 'Um gesto teatral para chamar o garçom.'),
        x('Une sortie ____ : la porte était fermée.', 'théâtrale', 'Uma saída teatral: a porta estava fechada.'),
        x('Des effets ____ avec une lampe de poche.', 'théâtraux', 'Efeitos teatrais com uma lanterna.'),
      ],
      explanation: {
        lead: 'Plural **théâtraux**. Os dois chapéus vêm de **théâtre**: "tê-a-tral".',
        blocks: [
          block('A plateia', 'Trezentas cadeiras.', [
            ['aller au **théâtre**', 'ir ao teatro'],
          ]),
        ],
      },
    }),
    s('ému', 'adjective', {
      definition: 'qui sent une émotion forte',
      definitionPt: 'que sente uma emoção forte',
      translationPt: 'emocionado', english: 'moved', topics: ['feelings'],
      examples: [
        x('Il est ____ par une publicité pour lessive.', 'ému', 'Ele está emocionado com uma propaganda de sabão em pó.'),
        x('____, elle a oublié de sortir de scène.', 'Émue', 'Emocionada, ela esqueceu de sair de cena.', 'pc'),
        x('Des parents ____ au troisième rang.', 'émus', 'Pais emocionados na terceira fila.'),
      ],
      explanation: {
        lead: 'De **émouvoir**, comover. O que emociona: **émouvant**.',
        blocks: [
          block('O que causa', 'O filme, a carta.', [
            ["c'est très **émouvant**", 'é muito emocionante'],
          ]),
        ],
      },
    }),
    s('festivalier', 'noun', {
      definition: 'personne qui participe à un grand événement culturel',
      definitionPt: 'pessoa que participa de um grande evento cultural',
      translationPt: 'frequentador de festival', english: 'festivalgoer', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('Le ____ dort trois heures et voit cinq pièces.', 'festivalier', 'O frequentador do festival dorme três horas e vê cinco peças.'),
        x('Une ____ distribue ses propres tracts.', 'festivalière', 'Uma frequentadora do festival distribui os seus próprios panfletos.'),
        x("Les ____ marchent sur les pavés, l'éventail à la main.", 'festivaliers', 'Os frequentadores do festival andam pelos paralelepípedos, de leque na mão.'),
      ],
      explanation: {
        lead: 'Em Avignon, há o **in**, oficial, e o **off**, com mais de mil peças em garagens e capelas.',
        blocks: [
          block('In e off', 'Escolha um lado.', [
            ["le **off** d'Avignon", 'o festival alternativo de Avignon'],
          ]),
        ],
      },
    }),
    s('répétition', 'noun', {
      definition: 'séance de travail avant le spectacle',
      definitionPt: 'sessão de trabalho antes do espetáculo',
      translationPt: 'ensaio, repetição', english: 'rehearsal', gender: 'f', topics: ['hobbies', 'work'],
      examples: [
        x('La ____ a commencé sans le héros.', 'répétition', 'O ensaio começou sem o herói.', 'pc'),
        x('Encore une ____ et je connais ton rôle.', 'répétition', 'Mais um ensaio e eu sei o seu papel.'),
        x('Après cent ____, ça paraît naturel.', 'répétitions', 'Depois de cem ensaios, parece natural.'),
      ],
      explanation: {
        lead: 'Falso amigo pela metade: **répéter** é repetir e também ensaiar.',
        blocks: [
          block('O último', 'De figurino e tudo.', [
            ['la **répétition** générale', 'o ensaio geral'],
          ]),
        ],
      },
    }),
    s('planche', 'noun', {
      definition: 'long morceau de bois plat ; au pluriel, la scène',
      definitionPt: 'pedaço comprido de madeira plana; no plural, o palco',
      translationPt: 'tábua, palco', english: 'board, stage', gender: 'f', topics: ['home', 'hobbies'],
      examples: [
        x('Une ____ craque au moment du silence.', 'planche', 'Uma tábua range na hora do silêncio.'),
        x('Il est monté sur les ____ à six ans.', 'planches', 'Ele subiu ao palco aos seis anos.', 'pc'),
        x('Une ____ de fromages après le spectacle.', 'planche', 'Uma tábua de queijos depois do espetáculo.'),
      ],
      explanation: {
        lead: '**Brûler les planches**: atuar com fogo. **La planche à voile** é o windsurf.',
        blocks: [
          block('No mar', 'Outra tábua.', [
            ['la **planche** à voile', 'o windsurf'],
          ]),
        ],
      },
    }),
    s('éclairage', 'noun', {
      definition: 'façon de mettre de la lumière dans un lieu',
      definitionPt: 'modo de pôr luz num lugar',
      translationPt: 'iluminação', english: 'lighting', gender: 'm', topics: ['hobbies', 'home'],
      examples: [
        x("L'____ me vieillit de dix ans.", 'éclairage', 'A iluminação me envelhece dez anos.'),
        x("Un ____ bleu, et c'est la nuit.", 'éclairage', 'Uma iluminação azul, e é noite.'),
        x('Les ____ sont faits par sa mère.', 'éclairages', 'A iluminação é feita pela mãe dele.'),
      ],
      explanation: {
        lead: 'De **clair**. O éclair, de chocolate, é o raio: some num relâmpago!',
        blocks: [
          block('O doce', 'Um relâmpago.', [
            ['un **éclair** au chocolat', 'uma bomba de chocolate'],
          ]),
        ],
      },
    }),
    s('figurant', 'noun', {
      definition: 'acteur sans texte, dans la foule',
      definitionPt: 'ator sem texto, na multidão',
      translationPt: 'figurante', english: 'extra', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('Le ____ regarde la caméra, encore.', 'figurant', 'O figurante olha para a câmera, de novo.'),
        x('Une ____ a volé la scène à la star.', 'figurante', 'Uma figurante roubou a cena da estrela.', 'pc'),
        x('Cent ____ et douze costumes.', 'figurants', 'Cem figurantes e doze figurinos.'),
      ],
      explanation: {
        lead: 'Quase igual ao nosso. No clichê, é o mais atento: come primeiro no bufê.',
        blocks: [
          block('O bufê', 'Motivo de tudo.', [
            ['le **buffet** est ouvert', 'o bufê está aberto'],
          ]),
        ],
      },
    }),
    s('cabotin', 'noun', {
      definition: 'acteur qui en fait trop pour plaire',
      definitionPt: 'ator que exagera para agradar',
      translationPt: 'canastrão', english: 'ham actor', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('Quel ____ ! Il est mort trois fois.', 'cabotin', 'Que canastrão! Ele morreu três vezes.', 'pc'),
        x('Un vieux ____ que tout le monde adore.', 'cabotin', 'Um velho canastrão que todo mundo adora.'),
        x('Des ____, il y en a aussi au bureau.', 'cabotins', 'Canastrões também existem no escritório.'),
      ],
      explanation: {
        lead: 'Verbo: **cabotiner**, fazer cena. Désiré prefere dizer "generoso".',
        blocks: [
          block('Exagerar', 'Na vida também.', [
            ['tu en fais **trop** !', 'você está exagerando!'],
          ]),
        ],
      },
    }),
    s('acclamer', 'verb', {
      definition: "saluer quelqu'un par des cris de joie",
      definitionPt: 'saudar alguém com gritos de alegria',
      translationPt: 'aclamar', english: 'to cheer', topics: ['feelings', 'hobbies'],
      antonym: ['siffler', 'vaiar'],
      examples: [
        x('Le public ____ le chien du décor.', 'acclame', 'O público aclama o cachorro do cenário.'),
        x("On l'a ____ debout, pour partir plus vite.", 'acclamé', 'Aclamaram o ator de pé, para ir embora mais rápido.', 'pc'),
        x('Il se fait ____ par sa famille.', 'acclamer', 'Ele se faz aclamar pela família.', 'inf'),
      ],
      explanation: {
        lead: 'Aplauso dito por escrito: **bravo !** **Bis !** pede mais uma.',
        blocks: [
          block('Mais uma', 'Nem sempre há.', [
            ['**bis** ! bis !', 'mais um! mais um!'],
          ]),
        ],
      },
    }),
    s('sifflet', 'noun', {
      definition: "petit objet qui fait un bruit aigu ; au pluriel, signe que le public n'aime pas",
      definitionPt: 'objetinho que faz um barulho agudo; no plural, sinal de que o público não gosta',
      translationPt: 'apito, vaia', english: 'whistle', gender: 'm', topics: ['hobbies', 'sports'],
      examples: [
        x("L'arbitre a avalé son ____.", 'sifflet', 'O juiz engoliu o apito.', 'pc'),
        x('Des ____ au balcon, des fleurs en bas.', 'sifflets', 'Vaias no balcão, flores embaixo.'),
        x('Un coup de ____, et la gare se vide.', 'sifflet', 'Um apito, e a estação se esvazia.'),
      ],
      explanation: {
        lead: 'No teatro, assobiar dá azar: os marinheiros dos bastidores se comunicavam assim.',
        blocks: [
          block('Sem voz', 'De surpresa.', [
            ["ça m'a coupé le **sifflet**", 'fiquei sem fala'],
          ]),
        ],
      },
    }),
    s('monologue', 'noun', {
      definition: 'texte dit par une personne seule',
      definitionPt: 'texto dito por uma pessoa sozinha',
      translationPt: 'monólogo', english: 'monologue', gender: 'm', topics: ['hobbies', 'communication'],
      examples: [
        x("Son ____ s'adresse à un frigo.", 'monologue', 'O monólogo dele é dirigido a uma geladeira.'),
        x("Un dîner avec lui, c'est un ____.", 'monologue', 'Um jantar com ele é um monólogo.'),
        x('Deux ____ en même temps : un couple.', 'monologues', 'Dois monólogos ao mesmo tempo: um casal.'),
      ],
      explanation: {
        lead: '**Mono-**, um só; **dia-**, através. O diálogo precisa de você.',
        blocks: [
          block('A dois', 'O seu forte.', [
            ['un **dialogue**', 'um diálogo'],
          ]),
        ],
      },
    }),
    s('scénario', 'noun', {
      definition: "texte d'un film ; aussi, suite d'événements possible",
      definitionPt: 'texto de um filme; também, sequência possível de acontecimentos',
      translationPt: 'roteiro, cenário', english: 'script, scenario', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Le ____ tient sur une serviette.', 'scénario', 'O roteiro cabe num guardanapo.'),
        x('Un ____ catastrophe : plus de café.', 'scénario', 'Um cenário catastrófico: acabou o café.'),
        x('Trois ____, un seul budget.', 'scénarios', 'Três roteiros, um só orçamento.'),
      ],
      explanation: {
        lead: 'Falso amigo: o cenário do palco é **le décor**. O **scénario** é o roteiro.',
        blocks: [
          block('Quem escreve', 'Mal pago, dizem.', [
            ['un **scénariste**', 'um roteirista'],
          ]),
        ],
      },
    }),
    s('dénouement', 'noun', {
      definition: "fin d'une histoire, quand tout s'explique",
      definitionPt: 'fim de uma história, quando tudo se explica',
      translationPt: 'desfecho', english: 'ending', gender: 'm', topics: ['hobbies', 'time'],
      examples: [
        x("Le ____ surprend même l'auteur.", 'dénouement', 'O desfecho surpreende até o autor.'),
        x('Un ____ heureux, pour une fois.', 'dénouement', 'Um desfecho feliz, para variar.'),
        x('On devine le ____ au générique.', 'dénouement', 'A gente adivinha o desfecho nos créditos de abertura.'),
      ],
      explanation: {
        lead: '**Dé-** + **nouer**: desfazer o nó. O nosso "desenlace", igualzinho.',
        blocks: [
          block('O nó', 'De sapato ou de história.', [
            ['**dénouer** ses lacets', 'desamarrar os cadarços'],
          ]),
        ],
      },
    }),
    s('humour', 'noun', {
      definition: 'qualité de celui qui voit le côté drôle des choses',
      definitionPt: 'qualidade de quem vê o lado engraçado das coisas',
      translationPt: 'humor', english: 'humor', gender: 'm', topics: ['feelings', 'people'],
      examples: [
        x('Son ____ arrive avec deux minutes de retard.', 'humour', 'O humor dele chega com dois minutos de atraso.'),
        x('Un ____ noir comme le café.', 'humour', 'Um humor negro como o café.'),
        x('Sans ____, pas de voyage possible.', 'humour', 'Sem humor, não há viagem possível.'),
      ],
      explanation: {
        lead: "Dois irmãos: **l'humour** é a graça; **l'humeur** é o estado de espírito.",
        blocks: [
          block('O outro', 'Cuidado na segunda de manhã.', [
            ['être de mauvaise **humeur**', 'estar de mau humor'],
          ]),
        ],
      },
    }),
    s('ironie', 'noun', {
      definition: "fait de dire le contraire de ce qu'on pense",
      definitionPt: 'ato de dizer o contrário do que se pensa',
      translationPt: 'ironia', english: 'irony', gender: 'f', topics: ['communication'],
      examples: [
        x('« Quel talent ! » dit-il, avec ____.', 'ironie', '"Que talento!", diz ele, com ironia.'),
        x("L'____, c'est que le perdu, c'était le guide.", 'ironie', 'A ironia é que o perdido era o guia.', 'im'),
        x('Son ____ passe mal par message.', 'ironie', 'A ironia dele funciona mal por mensagem.'),
      ],
      explanation: {
        lead: 'Em textos, os franceses avisam: **(ironie)**. Mesmo assim alguém se ofende.',
        blocks: [
          block('Do destino', 'Com um suspiro.', [
            ["l'**ironie** du sort", 'a ironia do destino'],
          ]),
        ],
      },
    }),
    s('pantomime', 'noun', {
      definition: 'spectacle sans paroles, avec des gestes',
      definitionPt: 'espetáculo sem palavras, com gestos',
      translationPt: 'pantomima, mímica', english: 'pantomime', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Une ____ pour demander le sel.', 'pantomime', 'Uma mímica para pedir o sal.'),
        x('La ____ du chauffeur : « à droite ! »', 'pantomime', 'A mímica do motorista: "à direita!".'),
        x('Les ____ amusent aussi les sourds.', 'pantomimes', 'As pantomimas divertem também os surdos.'),
      ],
      explanation: {
        lead: 'O artista é **un mime**: Marcel Marceau, luva branca, parede invisível.',
        blocks: [
          block('O artista', 'Preso numa caixa de ar.', [
            ['un **mime** dans la rue', 'um mímico na rua'],
          ]),
        ],
      },
    }),
    s('gestuelle', 'noun', {
      definition: 'façon de bouger les mains et le corps',
      definitionPt: 'modo de mover as mãos e o corpo',
      translationPt: 'gestual, linguagem corporal', english: 'body language', gender: 'f', topics: ['communication', 'hobbies'],
      examples: [
        x('Sa ____ dit plus que ses mots.', 'gestuelle', 'O gestual dele diz mais que as palavras.'),
        x("La ____ du chef d'orchestre inquiète les pigeons.", 'gestuelle', 'Os gestos do maestro preocupam os pombos.'),
        x('Une ____ précise, héritée du mime.', 'gestuelle', 'Um gestual preciso, herdado da mímica.'),
      ],
      explanation: {
        lead: 'Do **geste**. O francês fala com os ombros: levantou, é "sei lá".',
        blocks: [
          block('Sem palavras', 'Lábios fazem "pff".', [
            ['**hausser** les épaules', 'dar de ombros'],
          ]),
        ],
      },
    }),
    s('doublure', 'noun', {
      definition: "acteur qui remplace un autre ; aussi, tissu à l'intérieur d'un vêtement",
      definitionPt: 'ator que substitui outro; também, tecido no interior de uma roupa',
      translationPt: 'dublê, substituto, forro', english: 'understudy, lining', gender: 'f', topics: ['hobbies', 'clothes'],
      examples: [
        x('La ____ espère un petit rhume de la star.', 'doublure', 'A substituta espera um resfriadinho da estrela.'),
        x('La ____ de mon manteau est déchirée.', 'doublure', 'O forro do meu casaco está rasgado.'),
        x('Deux ____ pour une seule cascade.', 'doublures', 'Dois dublês para uma só cena de ação.'),
      ],
      explanation: {
        lead: 'Para voz em outra língua: **le doublage**; quem faz: **un doubleur**.',
        blocks: [
          block('Dublagem', 'Ou legenda?', [
            ['un film **doublé**', 'um filme dublado'],
          ]),
        ],
      },
    }),
    s('rigoler', 'verb', {
      definition: 'rire (familier)',
      definitionPt: 'rir (informal)',
      translationPt: 'dar risada, brincar', english: 'to laugh', topics: ['feelings'],
      antonym: ['pleurer', 'chorar'],
      examples: [
        x("On ____, mais c'est sérieux.", 'rigole', 'A gente ri, mas é sério.'),
        x('Toute la salle a ____, sauf le critique.', 'rigolé', 'A sala toda riu, menos o crítico.', 'pc'),
        x('Tu veux ____ ? Il est minuit !', 'rigoler', 'Está brincando? É meia-noite!', 'inf'),
      ],
      explanation: {
        lead: 'O verbo de rir no dia a dia. **Rigolo**: engraçado.',
        blocks: [
          block('Engraçado', 'Bicho, pessoa ou chapéu.', [
            ["c'est **rigolo** !", 'que engraçado!'],
          ]),
        ],
      },
    }),
    s('plaisanter', 'verb', {
      definition: 'dire des choses pour faire rire',
      definitionPt: 'dizer coisas para fazer rir',
      translationPt: 'brincar, fazer piada', english: 'to joke', topics: ['communication', 'feelings'],
      examples: [
        x('Il ____ même chez le dentiste.', 'plaisante', 'Ele faz piada até no dentista.'),
        x('Elle a ____ pour cacher sa peur.', 'plaisanté', 'Ela fez piada para esconder o medo.', 'pc'),
        x('On ne doit pas ____ avec le fromage.', 'plaisanter', 'Com queijo não se brinca.', 'inf'),
      ],
      explanation: {
        lead: 'Brincar com brinquedo é **jouer**; com palavras, **plaisanter**.',
        blocks: [
          block('A piada', 'De bom ou mau gosto.', [
            ['une **plaisanterie**', 'uma brincadeira, uma piada'],
          ]),
        ],
      },
    }),
    s('ridicule', 'adjective', {
      definition: 'qui fait rire sans le vouloir',
      definitionPt: 'que faz rir sem querer',
      translationPt: 'ridículo', english: 'ridiculous', topics: ['descriptions'],
      examples: [
        x("Ce chapeau est ____, j'en prends deux.", 'ridicule', 'Este chapéu é ridículo, vou levar dois.'),
        x('Un prix ____ pour un si grand spectacle.', 'ridicule', 'Um preço ridículo para um espetáculo tão grande.'),
        x('Des moustaches ____, mais collées pour la soirée.', 'ridicules', 'Bigodes ridículos, mas colados pela noite toda.'),
      ],
      explanation: {
        lead: 'Consolo oficial: **le ridicule ne tue pas**, o ridículo não mata.',
        blocks: [
          block('O consolo', 'Dance assim mesmo.', [
            ['le **ridicule** ne tue pas', 'ninguém morre de vergonha'],
          ]),
        ],
      },
    }),
    s('audition', 'noun', {
      definition: "essai d'un acteur pour avoir un rôle ; aussi, sens de l'oreille",
      definitionPt: 'teste de um ator para conseguir um papel; também, sentido do ouvido',
      translationPt: 'teste, audição', english: 'audition, hearing', gender: 'f', topics: ['hobbies', 'work'],
      examples: [
        x("Il a raté l'____, mais gagné une femme.", 'audition', 'Ele não passou no teste, mas ganhou uma esposa.', 'pc'),
        x('Une ____ à sept heures, qui fait ça ?', 'audition', 'Um teste às sete da manhã, quem faz isso?'),
        x('Mon ____ baisse, surtout le lundi.', 'audition', 'A minha audição está piorando, principalmente às segundas.'),
      ],
      explanation: {
        lead: 'No cinema, os testes são **un casting**.',
        blocks: [
          block('No cinema', 'Fila na porta.', [
            ['passer un **casting**', 'fazer um teste de elenco'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Tenir la chandelle', {
      definition: "être seul avec un couple d'amoureux",
      definitionPt: 'Eles se beijam. Você olha o cardápio. De novo.',
      translationPt: 'segurar vela', english: 'To be a third wheel', topics: ['people', 'feelings'],
      example: { text: 'Allez au cinéma sans moi, je ne veux pas tenir la ____.', answer: 'chandelle', wrong: ['chandelles', 'cannelle', 'chapelle'], pt: 'Vão ao cinema sem mim, não quero segurar vela.' },
      explanation: {
        lead: 'Igual a nós! Só que a deles é de sebo: **une chandelle**.',
        blocks: [
          block('A de cera', 'No bolo.', [
            ['souffler les **bougies**', 'apagar as velinhas'],
          ]),
        ],
      },
    }),
    p('Brûler les planches', {
      definition: 'jouer sur scène avec passion',
      definitionPt: 'Ela entra, e o teatro inteiro esquece de respirar.',
      translationPt: 'arrasar no palco', english: 'To set the stage alight', topics: ['hobbies'],
      example: { text: 'Ce soir, Désiré veut brûler les ____.', answer: 'planches', wrong: ['plages', 'planche', 'branches'], pt: 'Hoje à noite, Désiré quer arrasar no palco.' },
      explanation: {
        lead: 'Fogo de talento, não de verdade. Os bombeiros assistem na coxia.',
        blocks: [
          block('Queimar etapas', 'Outra pressa.', [
            ['**brûler** les étapes', 'queimar etapas'],
          ]),
        ],
      },
    }),
    p('Vendre la mèche', {
      definition: 'révéler un secret sans le vouloir',
      definitionPt: '"Que festa surpresa?" Ops.',
      translationPt: 'dar com a língua nos dentes', english: 'To let the cat out of the bag', topics: ['communication'],
      example: { text: 'Ne raconte pas la fin, tu vas vendre la ____ !', answer: 'mèche', wrong: ['pêche', 'mèches', 'crèche'], pt: 'Não conte o final, você vai dar com a língua nos dentes!' },
      explanation: {
        lead: '**La mèche** é o pavio da bomba escondida. Descoberto, acabou a surpresa.',
        blocks: [
          block('No cabelo', 'Outra mecha.', [
            ['se faire des **mèches**', 'fazer luzes no cabelo'],
          ]),
        ],
      },
    }),
    p('Le rideau tombe', {
      definition: "c'est la fin d'un spectacle ou d'une époque",
      definitionPt: 'Silêncio. Uma luz se apaga. Alguém funga.',
      translationPt: 'cai o pano', english: 'The curtain falls', topics: ['hobbies', 'time'],
      example: { text: 'Désiré salue, et le ____ tombe.', answer: 'rideau', wrong: ['radeau', 'rideaux', 'gâteau'], pt: 'Désiré agradece, e cai o pano.' },
      explanation: {
        lead: 'Vale para carreiras, amores e lojas que fecham.',
        blocks: [
          block('Em casa', 'Contra o sol.', [
            ['ferme les **rideaux**', 'feche as cortinas'],
          ]),
        ],
      },
    }),
    p('Jouer la comédie', {
      definition: "faire semblant d'avoir un sentiment",
      definitionPt: 'Ele manca só quando alguém está olhando.',
      translationPt: 'fazer teatro, fingir', english: 'To put on an act', topics: ['feelings', 'communication'],
      example: { text: "Tu n'as pas mal, arrête de jouer la ____ !", answer: 'comédie', wrong: ['comédies', 'tragédie', 'comique'], pt: 'Você não está com dor, pare de fazer teatro!' },
      explanation: {
        lead: 'É também a profissão: **jouer la comédie** é ser ator.',
        blocks: [
          block('Fingir', 'O verbo direto.', [
            ['faire **semblant** de dormir', 'fingir que dorme'],
          ]),
        ],
      },
    }),
    p('Avoir plusieurs casquettes', {
      definition: 'avoir plusieurs fonctions à la fois',
      definitionPt: 'Atriz às oito, bilheteira às nove, faxineira às dez.',
      translationPt: 'ter várias funções', english: 'To wear many hats', topics: ['work'],
      example: { text: 'Dans une petite troupe, il faut avoir plusieurs ____.', answer: 'casquettes', wrong: ['casquette', 'cassettes', 'chaussettes'], pt: 'Numa trupe pequena, é preciso ter várias funções.' },
      explanation: {
        lead: 'Nós vestimos camisas; eles trocam de boné.',
        blocks: [
          block('Os chapéus da França', 'Um para cada um.', [
            ['un **béret**, une casquette', 'uma boina, um boné'],
          ]),
        ],
      },
    }),
    p('Être tiré à quatre épingles', {
      definition: 'être habillé avec un soin parfait',
      definitionPt: 'Nem um vinco. O lenço combina com a meia.',
      translationPt: 'estar impecável', english: 'To be dressed to the nines', topics: ['clothes'],
      example: { text: 'Pour la première, il faut être tiré à quatre ____.', answer: 'épingles', wrong: ['épingle', 'ongles', 'épices'], pt: 'Para a estreia, é preciso estar impecável.' },
      explanation: {
        lead: 'Quatro alfinetes esticam bem um lenço, sem nenhuma ruga.',
        blocks: [
          block('O alfinete', 'Cuidado ao sentar.', [
            ['une **épingle** à nourrice', 'um alfinete de segurança'],
          ]),
        ],
      },
    }),
    p('Un four', {
      definition: 'un échec total au théâtre',
      definitionPt: 'Trezentas cadeiras. Quatro pessoas. Duas eram da família.',
      translationPt: 'um fracasso de bilheteria', english: 'A flop', topics: ['hobbies'],
      example: { text: 'Sa pièce sur les impôts a été un vrai ____.', answer: 'four', wrong: ['fort', 'jour', 'foin'], pt: 'A peça dele sobre impostos foi um verdadeiro fracasso.' },
      explanation: {
        lead: 'Sem público, apagavam-se as velas: escuro como um forno.',
        blocks: [
          block('O da cozinha', 'Duzentos graus.', [
            ['sortir du **four**', 'sair do forno'],
          ]),
        ],
      },
    }),
    p('Pour la petite histoire', {
      definition: 'pour ajouter une anecdote amusante',
      definitionPt: '"Aliás, este casaco foi do porteiro do Molière..."',
      translationPt: 'só por curiosidade', english: 'As a side note', topics: ['communication'],
      example: { text: 'Pour la petite ____, ce fauteuil porte malheur.', answer: 'histoire', wrong: ['histoires', 'victoire', 'armoire'], pt: 'Só por curiosidade, esta poltrona dá azar.' },
      explanation: {
        lead: 'Os guias adoram: vem sempre antes da melhor parte.',
        blocks: [
          block('A grande', 'Com maiúscula.', [
            ['la grande **Histoire**', 'a História'],
          ]),
        ],
      },
    }),
    p('Avoir le mot pour rire', {
      definition: 'savoir faire une blague à chaque occasion',
      definitionPt: 'No enterro, no trânsito, no dentista: sempre uma.',
      translationPt: 'ter sempre uma piada pronta', english: 'To always have a joke ready', topics: ['communication', 'feelings'],
      example: { text: 'Même malade, il semble toujours avoir le ____ pour rire.', answer: 'mot', wrong: ['mots', 'mort', 'maux'], pt: 'Mesmo doente, ele parece ter sempre uma piada pronta.' },
      explanation: {
        lead: 'E **le mot de la fin** é a última palavra, a que fecha.',
        blocks: [
          block('A última', 'Com chave de ouro.', [
            ['le **mot** de la fin', 'a palavra final'],
          ]),
        ],
      },
    }),
    p('Connaître la musique', {
      definition: 'savoir déjà comment les choses se passent',
      definitionPt: '"Amanhã eu devolvo o dinheiro." Você sorri.',
      translationPt: 'já conhecer essa história', english: 'To know the score', topics: ['communication'],
      example: { text: '« Je commence lundi » ? On commence à connaître la ____ !', answer: 'musique', wrong: ['musiques', 'médecine', 'magique'], pt: '"Começo segunda"? A gente já conhece essa história!' },
      explanation: {
        lead: 'Mesma ideia: **connaître la chanson**. É até título de filme.',
        blocks: [
          block('A canção', 'O filme de Resnais.', [
            ['on connaît la **chanson**', 'essa eu já conheço'],
          ]),
        ],
      },
    }),
    p('Faire son cinéma', {
      definition: "exagérer pour attirer l'attention",
      definitionPt: 'Uma farpa no dedo, e ele pede um padre.',
      translationPt: 'fazer cena', english: 'To make a scene', topics: ['feelings'],
      example: { text: 'Laisse-le pleurer, il aime faire son ____.', answer: 'cinéma', wrong: ['cinémas', 'chemin', 'cimetière'], pt: 'Deixe-o chorar, ele gosta de fazer cena.' },
      explanation: {
        lead: 'Teatro, comédia, cinema: tudo serve para acusar de exagero.',
        blocks: [
          block('Outra cena', 'De casal, geralmente.', [
            ['faire une **scène**', 'fazer um escândalo'],
          ]),
        ],
      },
    }),
    p('Casser les pieds', {
      definition: "ennuyer ou gêner quelqu'un (familier)",
      definitionPt: 'A mesma pergunta. Pela quinta vez.',
      translationPt: 'encher o saco', english: "To get on someone's nerves", topics: ['feelings'],
      example: { text: 'Arrête de me casser les ____ avec tes vers !', answer: 'pieds', wrong: ['pied', 'pages', 'pierres'], pt: 'Pare de me encher o saco com os seus versos!' },
      explanation: {
        lead: 'Quem faz isso é **un casse-pieds**, um chato. Mais bruto: **casser les oreilles**, de barulho.',
        blocks: [
          block('O chato', 'Mora no andar de cima.', [
            ['quel **casse**-pieds !', 'que chato!'],
          ]),
        ],
      },
    }),
    p('Merci du compliment !', {
      definition: 'réponse ironique à une remarque désagréable',
      definitionPt: '"Você parece menos feio hoje." Você sorri.',
      translationPt: 'obrigado pela parte que me toca!', english: 'Thanks for the compliment!', topics: ['communication', 'greetings'],
      example: { text: 'Moi, un figurant ? Merci du ____ !', answer: 'compliment', wrong: ['complément', 'compliments', 'comportement'], pt: 'Eu, um figurante? Obrigado pela parte que me toca!' },
      explanation: {
        lead: 'Também pode ser sincero. O tom é tudo, e Désiré tem oito.',
        blocks: [
          block('O sincero', 'Aceite, vai.', [
            ['faire un **compliment**', 'fazer um elogio'],
          ]),
        ],
      },
    }),
    p('Rire jaune', {
      definition: 'cacher sa gêne derrière un faux sourire',
      definitionPt: 'A piada era sobre você. Todos olham.',
      translationPt: 'dar um sorriso amarelo', english: 'To force a laugh', topics: ['feelings'],
      example: { text: "La critique m'a fait ____ jaune.", answer: 'rire', wrong: ['dire', 'cire', 'lire'], pt: 'A crítica me fez dar um sorriso amarelo.' },
      explanation: {
        lead: 'Amarelo nas duas línguas! Era a cor da traição.',
        blocks: [
          block('O contrário', 'Barriga doendo.', [
            ['rire aux **éclats**', 'gargalhar'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('avignon-audition', "L'audition surprise", {
      cefr: 'B2',
      summaryPt: 'No teatro: você entrou para usar o banheiro e saiu com um papel',
      topics: ['hobbies', 'work'],
      dialogue: {
        scene: "Tu cherches les toilettes d'un théâtre. Une dame te tend un texte.",
        scenePt: 'Você procura o banheiro de um teatro. Uma senhora entrega um texto para você.',
        partner: { name: 'Capucine, metteuse en scène', icon: '🎬' },
        turns: [
          { speaker: 'them', text: 'Enfin ! Numéro quarante-deux. Monte sur scène.', pt: 'Até que enfim! Número quarenta e dois. Suba no palco.' },
          { speaker: 'you', text: 'Pardon, je cherchais juste les toilettes.', pt: 'Desculpe, eu só estava procurando o banheiro.', wrong: ['Pardon, je cherchait juste les toilettes.', 'Pardon, je cherchais juste la toilettes.', "Pardon, j'ai cherchais juste les toilettes."] },
          { speaker: 'them', text: 'Magnifique ! Cette fragilité ! Continue.', pt: 'Magnífico! Que fragilidade! Continue.' },
          { speaker: 'you', text: "Une ____ à sept heures, qui fait ça ? C'est un malentendu !", answer: 'audition', wrong: ['auditions', 'addition', 'munition'], pt: 'Um teste às sete da manhã, quem faz isso? É um mal-entendido!' },
          { speaker: 'them', text: "Un malentendu... Oui ! C'est le thème de la pièce !", pt: 'Um mal-entendido... Sim! É o tema da peça!' },
          { speaker: 'you', text: 'Mais je ne suis pas comédien, je voyage.', pt: 'Mas eu não sou ator, eu viajo.', wrong: ['Mais je ne suis pas comédien, je voyages.', 'Mais je ne pas suis comédien, je voyage.', "Mais j'ai ne pas comédien, je voyage."] },
          { speaker: 'them', text: "Tous disent ça. Et l'accent ? Il est vrai ?", pt: 'Todos dizem isso. E o sotaque? É de verdade?' },
          { speaker: 'you', text: 'Oui, il est brésilien. Une sortie ____ : la porte était fermée.', answer: 'théâtrale', wrong: ['théâtral', 'théâtraux', 'théâtre'], pt: 'Sim, é brasileiro. Uma saída teatral: a porta estava fechada.' },
          { speaker: 'them', text: 'Tu as essayé de fuir par une porte peinte ! Du génie !', pt: 'Você tentou fugir por uma porta pintada! Genial!' },
          { speaker: 'you', text: 'Même après trente ans, il a le ____. Et moi, je suis nouveau.', answer: 'trac', wrong: ['tracs', 'trace', 'truc'], pt: 'Mesmo depois de trinta anos, ele tem medo do palco. E eu sou novo.' },
          { speaker: 'them', text: "Qui ça ? Désiré ? Il a peur du silence, c'est tout.", pt: 'Quem? O Désiré? Ele tem medo do silêncio, só isso.' },
          { speaker: 'you', text: "C'est quel rôle, au moins ?", pt: 'Que papel é, pelo menos?', wrong: ["C'est quelle rôle, au moins ?", "C'est quel rôles, au moins ?", "C'est qui rôle, au moins ?"] },
          { speaker: 'them', text: 'Un homme perdu qui cherche quelque chose. Tu ne trouves jamais.', pt: 'Um homem perdido que procura alguma coisa. Você nunca encontra.' },
          { speaker: 'you', text: 'Moi, un figurant ? Merci du ____ !', answer: 'compliment', wrong: ['complément', 'compliments', 'comportement'], pt: 'Eu, um figurante? Obrigado pela parte que me toca!' },
          { speaker: 'them', text: 'Ne le prends pas mal. Tu passes demain, à minuit.', pt: 'Não leve a mal. Você se apresenta amanhã, à meia-noite.' },
          { speaker: 'you', text: "Encore une ____ et je connais ton rôle. Je n'ai rien préparé !", answer: 'répétition', wrong: ['répétitions', 'représentation', 'respiration'], pt: 'Mais um ensaio e eu sei o seu papel. Eu não preparei nada!' },
          { speaker: 'them', text: 'Surtout, ne prépare rien ! Reste perdu.', pt: 'Não prepare nada, por favor! Continue perdido.' },
          { speaker: 'you', text: 'Ça, je sais faire. Et les toilettes ?', pt: 'Isso eu sei fazer. E o banheiro?', wrong: ['Ça, je connais faire. Et les toilettes ?', 'Ça, je sais faire. Et le toilettes ?', 'Ça, je sais fais. Et les toilettes ?'] },
          { speaker: 'them', text: "Ta peur est parfaite. Garde-la jusqu'à minuit.", pt: 'O seu medo é perfeito. Guarde-o até a meia-noite.' },
          { speaker: 'you', text: "Le ____ s'écroule, le public applaudit. Alors, tout peut arriver.", answer: 'décor', wrong: ['décors', 'détour', 'désir'], pt: 'O cenário desaba, o público aplaude. Então, tudo pode acontecer.' },
          { speaker: 'them', text: "Au fond, à gauche. La porte peinte, à droite, ne s'ouvre pas.", pt: 'No fundo, à esquerda. A porta pintada, à direita, não abre.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Désiré affirme qu'il faut jouer un rôle toute la journée. Toi, tu préfères rester naturel.",
      scenePt: 'Désiré afirma que é preciso representar um papel o dia inteiro. Você prefere ser natural.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Garçon ! Un café noir, comme ma nuit sans sommeil ! Et du sucre, monsieur, doux comme le soleil !', pt: 'Garçom! Um café preto, como a minha noite sem sono! E açúcar, senhor, doce como o sol!' },
        { speaker: 'you', text: "Le serveur t'a déjà apporté l'addition.", pt: 'O garçom já trouxe a conta para você.', wrong: ["Le serveur t'a déjà apporter l'addition.", "Le serveur a déjà t'apporté l'addition.", "Le serveur t'es déjà apporté l'addition."] },
        { speaker: 'them', text: "L'addition ! Ah, je meurs ! Dis à ma mère... que je dois trois euros.", pt: 'A conta! Ah, eu morro! Diga à minha mãe... que devo três euros.' },
        { speaker: 'you', text: 'Ce ____ meurt très bien. Relève-toi, les gens regardent.', answer: 'comédien', wrong: ['comédiens', 'comédie', 'compétition'], pt: 'Esse ator morre muito bem. Levante-se, as pessoas estão olhando.' },
        { speaker: 'them', text: "Ils regardent ? Alors, je reste. Pourquoi être naturel ? Le naturel, c'est l'entracte !", pt: 'Estão olhando? Então eu fico. Por que ser natural? O natural é o intervalo!' },
        { speaker: 'you', text: 'Laisse-le pleurer, il aime faire son ____.', answer: 'cinéma', wrong: ['cinémas', 'chemin', 'cimetière'], pt: 'Deixe-o chorar, ele gosta de fazer cena.' },
        { speaker: 'them', text: 'Je souffre en trois dimensions ! Et toi, au téléphone, avec ton chef, tu es naturel ?', pt: 'Eu sofro em três dimensões! E você, ao telefone com o seu chefe, é natural?' },
        { speaker: 'you', text: 'Pas tout à fait. Ma voix change.', pt: 'Não exatamente. A minha voz muda.', wrong: ['Pas tout à fait. Mon voix change.', 'Pas tout de fait. Ma voix change.', 'Pas tout à fait. Ma voix changes.'] },
        { speaker: 'them', text: 'Ha ! Un rôle ! Je le savais. Nous jouons tous, mal payés.', pt: 'Ha! Um papel! Eu sabia. Todos nós representamos, mal pagos.' },
        { speaker: 'you', text: 'Elle change de ____ comme de chaussettes. Moi, un seul me suffit.', answer: 'rôle', wrong: ['rôles', 'robe', 'roue'], pt: 'Ela troca de papel como de meia. Para mim, um só basta.' },
        { speaker: 'them', text: "Un seul ? Quel ennui ! Aujourd'hui, j'ai été roi, veuf et facteur.", pt: 'Um só? Que tédio! Hoje já fui rei, viúvo e carteiro.' },
        { speaker: 'you', text: 'Et quand es-tu Désiré ?', pt: 'E quando você é o Désiré?', wrong: ['Et quand est-tu Désiré ?', 'Et quand tu es-tu Désiré ?', 'Et quand es-toi Désiré ?'] },
        { speaker: 'them', text: '... Belle réplique. Le matin, une minute, devant la cafetière.', pt: '... Bela fala. De manhã, por um minuto, diante da cafeteira.' },
        { speaker: 'you', text: "Un rire ____ au mauvais moment. C'est ça, le vrai toi !", answer: 'spontané', wrong: ['spontanée', 'spontanés', 'spectacle'], pt: 'Um riso espontâneo na hora errada. Esse é o verdadeiro você!' },
        { speaker: 'them', text: "Tu m'as vu rire ? C'était écrit... Bon, non. C'était vrai.", pt: 'Você me viu rir? Estava no roteiro... Bom, não. Foi de verdade.' },
        { speaker: 'you', text: 'Même malade, il semble toujours avoir le ____ pour rire.', answer: 'mot', wrong: ['mots', 'mort', 'maux'], pt: 'Mesmo doente, ele parece ter sempre uma piada pronta.' },
        { speaker: 'them', text: 'Écris ça sur ma tombe. En lettres dorées. Avec un projecteur.', pt: 'Escreva isso no meu túmulo. Em letras douradas. Com um refletor.' },
        { speaker: 'you', text: "D'accord, mais lève-toi. Le café refroidit.", pt: 'Está bem, mas levante-se. O café está esfriando.', wrong: ["D'accord, mais lève-tu. Le café refroidit.", "D'accord, mais lèves-toi. Le café refroidit.", "D'accord, mais lève-toi. Le café refroidis."] },
        { speaker: 'them', text: 'Encore une minute. La dame là-bas a sorti son mouchoir.', pt: 'Só mais um minuto. A senhora ali pegou o lenço.' },
        { speaker: 'you', text: 'Un vieux ____ que tout le monde adore. Allez, on rentre !', answer: 'cabotin', wrong: ['cabotins', 'carotte', 'cabine'], pt: 'Um velho canastrão que todo mundo adora. Vamos, vamos embora!' },
        { speaker: 'them', text: 'Il refroidit... comme mon cœur ! Pardon. Merci pour le café.', pt: 'Está esfriando... como o meu coração! Desculpe. Obrigado pelo café.' },
      ],
    },
    {
      scene: "Une heure avant le spectacle, Désiré refuse de jouer : il a lu une mauvaise critique. Tu le fais changer d'avis.",
      scenePt: 'Uma hora antes do espetáculo, Désiré se recusa a atuar: leu uma crítica ruim. Você o faz mudar de ideia.',
      partner: boss,
      turns: [
        { speaker: 'them', text: '« Trop. » Un seul mot ! Le critique a écrit : « Trop. » Je quitte le théâtre !', pt: '"Demais." Uma palavra só! O crítico escreveu: "Demais." Vou largar o teatro!' },
        { speaker: 'you', text: 'Trop quoi ? Trop bien, peut-être ?', pt: 'Demais o quê? Bom demais, talvez?', wrong: ['Trop quoi ? Trop bon, peut-être ?', 'Trop que ? Trop bien, peut-être ?', 'Trop quoi ? Trop bien, peux-être ?'] },
        { speaker: 'them', text: 'Trop MOI ! Appelle la doublure. Donne-lui ma cape.', pt: 'EU demais! Chame o substituto. Dê a ele a minha capa.' },
        { speaker: 'you', text: 'La ____ espère un petit rhume de la star. Elle est déjà maquillée !', answer: 'doublure', wrong: ['doublures', 'douleur', 'dorure'], pt: 'A substituta espera um resfriadinho da estrela. Ela já está maquiada!' },
        { speaker: 'them', text: 'Déjà ?! Avec MON rouge à lèvres ?', pt: 'Já?! Com o MEU batom?' },
        { speaker: 'you', text: 'Sous sa ____, il cache ses notes. Pardon, je parle du souffleur.', answer: 'perruque', wrong: ['perruques', 'perroquet', 'père'], pt: 'Debaixo da peruca, ele esconde a cola. Desculpe, estou falando do ponto.' },
        { speaker: 'them', text: 'Tu essaies de me faire rire. Ça ne marche pas. Presque pas.', pt: 'Você está tentando me fazer rir. Não está funcionando. Quase não.' },
        { speaker: 'you', text: 'Il y a trois cents personnes dehors.', pt: 'Há trezentas pessoas lá fora.', wrong: ['Il y a trois cent personnes dehors.', 'Il y a trois cents personne dehors.', 'Il a trois cents personnes dehors.'] },
        { speaker: 'them', text: 'Trois cents critiques ! Trois cents « trop » !', pt: 'Trezentos críticos! Trezentos "demais"!' },
        { speaker: 'you', text: "Des lettres ____ lues à la bougie. Le public t'écrit, tu sais ?", answer: 'bouleversantes', wrong: ['bouleversant', 'bouleversante', 'bouleversé'], pt: 'Cartas comoventes lidas à luz de velas. O público escreve para você, sabia?' },
        { speaker: 'them', text: 'À moi ? Où sont ces lettres ? Pourquoi me les cache-t-on ?', pt: 'Para mim? Onde estão essas cartas? Por que as escondem de mim?' },
        { speaker: 'you', text: 'Des fleurs dans la ____ numéro trois. Et une carte, regarde.', answer: 'loge', wrong: ['loges', 'loyer', 'loupe'], pt: 'Flores no camarim número três. E um cartão, olhe.' },
        { speaker: 'them', text: 'Des fleurs... « À Désiré, qui fait trop. Merci. Une dame du quatrième rang. »', pt: 'Flores... "Para Désiré, que exagera. Obrigada. Uma senhora da quarta fila."' },
        { speaker: 'you', text: "Tu vois ? « Trop », c'est ton talent.", pt: 'Está vendo? "Demais" é o seu talento.', wrong: ["Tu vois ? « Trop », c'est ta talent.", "Tu voit ? « Trop », c'est ton talent.", 'Tu vois ? « Trop », ce es ton talent.'] },
        { speaker: 'them', text: "Mon talent, c'est trop ! Quelle phrase ! Où est ma cape ?", pt: 'O meu talento é demais! Que frase! Onde está a minha capa?' },
        { speaker: 'you', text: 'Ce soir, Désiré veut brûler les ____.', answer: 'planches', wrong: ['plages', 'planche', 'branches'], pt: 'Hoje à noite, Désiré quer arrasar no palco.' },
        { speaker: 'them', text: "Les brûler ? Je vais les faire fondre ! Mais j'ai le trac...", pt: 'Arrasar? Vou derreter tudo! Mas estou com frio na barriga...' },
        { speaker: 'you', text: 'Mange une banane et respire.', pt: 'Coma uma banana e respire.', wrong: ['Manges une banane et respire.', 'Mange une banane et respires.', 'Mange un banane et respire.'] },
        { speaker: 'them', text: 'Une banane ! Le remède des grands. Tu restes dans la salle ?', pt: 'Uma banana! O remédio dos grandes. Você fica na plateia?' },
        { speaker: 'you', text: 'Le public ____ le chien du décor. Et ce soir, ce sera toi.', answer: 'acclame', wrong: ['acclamions', 'acclament', 'acclamer'], pt: 'O público aclama o cachorro do cenário. E hoje à noite, vai ser você.' },
        { speaker: 'them', text: "Après le chien ? ... J'accepte. Il est très bon, ce chien.", pt: 'Depois do cachorro? ... Eu aceito. Ele é muito bom, esse cachorro.' },
      ],
    },
  ],
}
