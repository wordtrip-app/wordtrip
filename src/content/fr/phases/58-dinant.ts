import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 58: Dinant. The citadel and the saxophone: war words, beer and music.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:08'].boss

export const phase58: Phase = {
  id: 'fr:b2:08',
  number: 58,
  cefr: 'B2',
  city: 'Dinant',
  region: 'Bélgica',
  arrival: 'A ponte está cheia de saxofones do tamanho de gente, cada um de uma cor. Lá em cima, a cidadela vigia o rio desde sempre. Uma cabra de uniforme atravessa a rua, e ninguém se espanta.',
  senses: [
    s('bombarder', 'verb', {
      definition: 'lancer des engins qui explosent sur un lieu',
      definitionPt: 'lançar sobre um lugar coisas que explodem',
      translationPt: 'bombardear', english: 'to bomb', topics: ['actions'],
      examples: [
        x('Ils ont ____ la citadelle.', 'bombardé', 'Eles bombardearam a cidadela.', 'pc'),
        x('On me ____ de questions !', 'bombarde', 'Estão me bombardeando de perguntas!'),
        x('Il ne faut plus ____ personne.', 'bombarder', 'Não se deve mais bombardear ninguém.', 'inf'),
      ],
      explanation: {
        lead: 'De **bombe**. No sentido figurado, igual ao português: perguntas, mensagens, propaganda.',
        blocks: [
          block('O nome', 'Triste.', [
            ['un **bombardement**', 'um bombardeio'],
          ]),
        ],
      },
    }),
    s('envahir', 'verb', {
      definition: 'entrer de force dans un pays ; aussi, remplir un lieu',
      definitionPt: 'entrar à força num país; também, encher um lugar',
      translationPt: 'invadir', english: 'to invade', topics: ['actions'],
      examples: [
        x('Les touristes ____ le pont.', 'envahissent', 'Os turistas invadem a ponte.'),
        x("L'armée a ____ le pays en août.", 'envahi', 'O exército invadiu o país em agosto.', 'pc'),
        x('Les fourmis vont ____ la cuisine.', 'envahir', 'As formigas vão invadir a cozinha.', 'inf'),
      ],
      explanation: {
        lead: 'Segue **finir**: **ils envahissent**. O "h" separa: "ã-va-ir".',
        blocks: [
          block('Quem invade', 'Você já viu, em Gruyères.', [
            ['un **envahisseur**', 'um invasor'],
          ]),
        ],
      },
    }),
    s('capituler', 'verb', {
      definition: 'cesser de se battre et accepter la défaite',
      definitionPt: 'parar de lutar e aceitar a derrota',
      translationPt: 'render-se, capitular', english: 'to surrender', topics: ['actions'],
      examples: [
        x('La ville a ____ au bout de six jours.', 'capitulé', 'A cidade se rendeu depois de seis dias.', 'pc'),
        x('Je ____, prends le dernier chocolat.', 'capitule', 'Eu me rendo, pegue o último chocolate.'),
        x('Jamais il ne voudra ____.', 'capituler', 'Ele nunca vai querer se render.', 'inf'),
      ],
      explanation: {
        lead: 'Mais comum entre amigos: **je me rends !**',
        blocks: [
          block('Mãos para cima', 'No jogo.', [
            ['je me **rends** !', 'eu me rendo!'],
          ]),
        ],
      },
    }),
    s('occuper', 'verb', {
      definition: 'prendre un lieu ; aussi, remplir le temps',
      definitionPt: 'tomar um lugar; também, encher o tempo',
      translationPt: 'ocupar', english: 'to occupy', topics: ['actions', 'time'],
      examples: [
        x('Le chat ____ le fauteuil du colonel.', 'occupe', 'O gato ocupa a poltrona do coronel.'),
        x("L'ennemi a ____ la ville quatre ans.", 'occupé', 'O inimigo ocupou a cidade por quatro anos.', 'pc'),
        x('Comment ____ un dimanche de pluie ?', 'occuper', 'Como ocupar um domingo de chuva?', 'inf'),
      ],
      explanation: {
        lead: "**S'occuper de**: cuidar de. **C'est occupé !**, no banheiro.",
        blocks: [
          block('Cuidar', 'Muito usado.', [
            ["je m'**occupe** de tout", 'eu cuido de tudo'],
          ]),
        ],
      },
    }),
    s('assiéger', 'verb', {
      definition: 'entourer une ville avec une armée',
      definitionPt: 'cercar uma cidade com um exército',
      translationPt: 'sitiar, cercar', english: 'to besiege', topics: ['actions'],
      examples: [
        x('Ils ont ____ la citadelle dix-sept fois.', 'assiégé', 'Eles sitiaram a cidadela dezessete vezes.', 'pc'),
        x("Les fans ____ l'hôtel du chanteur.", 'assiègent', 'Os fãs cercam o hotel do cantor.'),
        x('On ne peut pas ____ une ville avec du pain.', 'assiéger', 'Não se pode sitiar uma cidade com pão.', 'inf'),
      ],
      explanation: {
        lead: 'Vem de **siège**: assento... e cerco. Sentar-se em volta e esperar.',
        blocks: [
          block('Cerco ou cadeira', 'A mesma palavra.', [
            ['le **siège** de la ville', 'o cerco da cidade'],
          ]),
        ],
      },
    }),
    s('lieutenant', 'noun', {
      definition: 'officier sous le capitaine',
      definitionPt: 'oficial abaixo do capitão',
      translationPt: 'tenente', english: 'lieutenant', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ a peur des chèvres.', 'lieutenant', 'O tenente tem medo de cabras.'),
        x('Deux ____ jouent aux cartes.', 'lieutenants', 'Dois tenentes jogam cartas.'),
        x('Oui, mon ____ !', 'lieutenant', 'Sim, meu tenente!'),
      ],
      explanation: {
        lead: 'Tem **lieu** e **tenant**: quem "ocupa o lugar" do capitão.',
        blocks: [
          block('Peça por peça', 'O molde.', [
            ['tenir **lieu** de', 'fazer as vezes de'],
          ]),
        ],
      },
    }),
    s('munition', 'noun', {
      definition: "ce qu'on met dans une arme",
      definitionPt: 'o que se põe numa arma',
      translationPt: 'munição', english: 'ammunition', gender: 'f', topics: ['work'],
      examples: [
        x('Les ____ sont mouillées, quel dommage !', 'munitions', 'As munições estão molhadas, que pena!'),
        x('Il ne reste plus de ____, ni de bière.', 'munitions', 'Não resta mais munição, nem cerveja.'),
        x('Une caisse de ____ pleine de partitions.', 'munitions', 'Uma caixa de munição cheia de partituras.'),
      ],
      explanation: {
        lead: 'Quase sempre no plural: **des munitions**.',
        blocks: [
          block('Em falta', 'Sentido figurado.', [
            ['être à court de **munitions**', 'estar sem argumentos'],
          ]),
        ],
      },
    }),
    s('uniforme', 'noun', {
      definition: 'vêtement identique pour tout un groupe',
      definitionPt: 'roupa igual para um grupo inteiro',
      translationPt: 'uniforme', english: 'uniform', gender: 'm', topics: ['clothes', 'work'],
      examples: [
        x('Son ____ a sept boutons dorés.', 'uniforme', 'O uniforme dele tem sete botões dourados.'),
        x('Des ____ bleus sèchent au vent.', 'uniformes', 'Uniformes azuis secam ao vento.'),
        x("Pas d'____ à l'école publique, ici.", 'uniforme', 'Na escola pública daqui, nada de uniforme.'),
      ],
      explanation: {
        lead: 'Também é adjetivo: **un ciel uniforme**, todo igual.',
        blocks: [
          block('Adjetivo', 'Sem botões.', [
            ['une couleur **uniforme**', 'uma cor uniforme'],
          ]),
        ],
      },
    }),
    s('citadelle', 'noun', {
      definition: "grande construction militaire au-dessus d'une ville",
      definitionPt: 'grande construção militar acima de uma cidade',
      translationPt: 'cidadela', english: 'citadel', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ domine le fleuve.', 'citadelle', 'A cidadela domina o rio.'),
        x("Quatre cents marches jusqu'à la ____.", 'citadelle', 'Quatrocentos degraus até a cidadela.'),
        x('Vauban a construit des ____ partout.', 'citadelles', 'Vauban construiu cidadelas por toda parte.', 'pc'),
      ],
      explanation: {
        lead: '"Cidadezinha" em italiano. Quem tem joelho ruim sobe de teleférico.',
        blocks: [
          block('Hoje', 'Só guarda turistas.', [
            ['monter à la **citadelle**', 'subir à cidadela'],
          ]),
        ],
      },
    }),
    s('caserne', 'noun', {
      definition: 'bâtiment où vivent les soldats ou les pompiers',
      definitionPt: 'construção onde vivem os soldados ou os bombeiros',
      translationPt: 'quartel', english: 'barracks', gender: 'f', topics: ['places', 'work'],
      examples: [
        x('La ____ dort à dix heures.', 'caserne', 'O quartel dorme às dez.'),
        x('Le bal des pompiers a lieu à la ____.', 'caserne', 'O baile dos bombeiros acontece no quartel.'),
        x('Deux ____ sont devenues des hôtels.', 'casernes', 'Dois quartéis viraram hotéis.', 'pc'),
      ],
      explanation: {
        lead: 'Dos bombeiros também: em 14 de julho, há baile lá dentro!',
        blocks: [
          block('O baile', 'Festa nacional.', [
            ['le **bal** des pompiers', 'o baile dos bombeiros'],
          ]),
        ],
      },
    }),
    s('occupation', 'noun', {
      definition: 'fait de prendre un pays par la force ; aussi, activité',
      definitionPt: 'ato de tomar um país à força; também, atividade',
      translationPt: 'ocupação', english: 'occupation', gender: 'f', topics: ['time', 'actions'],
      examples: [
        x("Pendant l'____, on cachait le jambon.", 'occupation', 'Durante a ocupação, escondia-se o presunto.', 'im'),
        x('Mon ____ préférée : ne rien faire.', 'occupation', 'A minha ocupação preferida: não fazer nada.'),
        x('Ses ____ lui prennent tout son temps.', 'occupations', 'As ocupações dele tomam todo o seu tempo.'),
      ],
      explanation: {
        lead: "Com maiúscula, **l'Occupation** é a alemã, de 1940 a 1944.",
        blocks: [
          block('Com maiúscula', 'Nos museus.', [
            ["sous l'**Occupation**", 'durante a Ocupação'],
          ]),
        ],
      },
    }),
    s('résistance', 'noun', {
      definition: 'fait de ne pas céder ; aussi, ceux qui se battent en secret',
      definitionPt: 'ato de não ceder; também, os que lutam em segredo',
      translationPt: 'resistência', english: 'resistance', gender: 'f', topics: ['actions', 'people'],
      examples: [
        x('Sa grand-mère était dans la ____.', 'Résistance', 'A avó dela fazia parte da Resistência.', 'im'),
        x('Le bocal offre une forte ____.', 'résistance', 'O pote oferece uma forte resistência.'),
        x('Aucune ____ devant une frite chaude.', 'résistance', 'Nenhuma resistência diante de uma batata frita quente.'),
      ],
      explanation: {
        lead: 'Quem fazia parte: **un résistant**, **une résistante**.',
        blocks: [
          block('No cardápio', 'Também existe.', [
            ['le plat de **résistance**', 'o prato principal'],
          ]),
        ],
      },
    }),
    s('libération', 'noun', {
      definition: 'fait de rendre libre',
      definitionPt: 'ato de tornar livre',
      translationPt: 'libertação', english: 'liberation', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ de la ville, en septembre.', 'libération', 'A libertação da cidade, em setembro.'),
        x('On a dansé toute la nuit de la ____.', 'Libération', 'Dançamos a noite inteira da Libertação.', 'pc'),
        x('Finir ce rapport : quelle ____ !', 'libération', 'Terminar este relatório: que libertação!'),
      ],
      explanation: {
        lead: '**Libération**, ou **Libé**, é também um jornal francês famoso.',
        blocks: [
          block('O jornal', 'Nas bancas.', [
            ['lire **Libé** au café', 'ler o Libé no café'],
          ]),
        ],
      },
    }),
    s('allié', 'noun', {
      definition: 'pays ou personne qui se bat avec nous',
      definitionPt: 'país ou pessoa que luta conosco',
      translationPt: 'aliado', english: 'ally', gender: 'm', topics: ['people'],
      antonym: ['ennemi', 'inimigo'],
      examples: [
        x('Le chien est mon seul ____ ici.', 'allié', 'O cachorro é o meu único aliado aqui.'),
        x('Les ____ arrivent par le nord.', 'alliés', 'Os aliados chegam pelo norte.'),
        x('Elle a trouvé une ____ au bureau.', 'alliée', 'Ela encontrou uma aliada no escritório.', 'pc'),
      ],
      explanation: {
        lead: 'De **allier**, unir. E a aliança do casamento é **une alliance**.',
        blocks: [
          block('No dedo', 'De ouro.', [
            ['une **alliance** en or', 'uma aliança de ouro'],
          ]),
        ],
      },
    }),
    s('brasseur', 'noun', {
      definition: 'personne qui fait de la bière',
      definitionPt: 'pessoa que faz cerveja',
      translationPt: 'cervejeiro', english: 'brewer', gender: 'm', topics: ['work', 'food'],
      examples: [
        x('Le ____ goûte dès huit heures.', 'brasseur', 'O cervejeiro prova desde as oito.'),
        x('Les ____ gardent leur recette secrète.', 'brasseurs', 'Os cervejeiros guardam a sua receita em segredo.'),
        x('Mon oncle est ____, et très populaire.', 'brasseur', 'O meu tio é cervejeiro, e muito popular.'),
      ],
      explanation: {
        lead: 'De **brasser**, mexer. **Une brasserie** é a fábrica... e o restaurante animado.',
        blocks: [
          block('Restaurante', 'Aberto o dia todo.', [
            ['dîner à la **brasserie**', 'jantar na brasserie'],
          ]),
        ],
      },
    }),
    s('abbaye', 'noun', {
      definition: 'bâtiment où vivent des religieux',
      definitionPt: 'construção onde vivem religiosos',
      translationPt: 'abadia', english: 'abbey', gender: 'f', topics: ['places'],
      examples: [
        x("L'____ vend du fromage et de la bière.", 'abbaye', 'A abadia vende queijo e cerveja.'),
        x('Une ____ cachée au fond de la vallée.', 'abbaye', 'Uma abadia escondida no fundo do vale.'),
        x('Les ____ belges sont très visitées, tiens !', 'abbayes', 'As abadias belgas são muito visitadas, vejam só!'),
      ],
      explanation: {
        lead: 'Soa "a-bê-i": o "y" é como dois "i".',
        blocks: [
          block('O chefe', 'E a chefe.', [
            ["l'**abbé**, l'**abbesse**", 'o abade, a abadessa'],
          ]),
        ],
      },
    }),
    s('moine', 'noun', {
      definition: "homme qui vit dans la prière avec d'autres hommes",
      definitionPt: 'homem que vive em oração com outros homens',
      translationPt: 'monge', english: 'monk', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ ne parle pas, il sert.', 'moine', 'O monge não fala, ele serve.'),
        x("Des ____ chantent avant l'aube.", 'moines', 'Monges cantam antes do amanhecer.'),
        x('Un ____ sur un tracteur nous salue.', 'moine', 'Um monge num trator nos cumprimenta.'),
      ],
      explanation: {
        lead: "Lembra **l'habit ne fait pas le moine**? É ele. A mulher é **une moniale**.",
        blocks: [
          block('O ditado', 'De Mônaco para cá.', [
            ["l'habit ne fait pas le **moine**", 'o hábito não faz o monge'],
          ]),
        ],
      },
    }),
    s('tonneau', 'noun', {
      definition: 'grand récipient rond en bois',
      definitionPt: 'grande recipiente redondo de madeira',
      translationPt: 'barril, tonel', english: 'barrel', gender: 'm', topics: ['food', 'home'],
      examples: [
        x("Un ____ roule dans l'escalier !", 'tonneau', 'Um barril está rolando pela escada!'),
        x('La bière dort six mois dans le ____.', 'tonneau', 'A cerveja dorme seis meses no barril.'),
        x('Des ____ servent de tables.', 'tonneaux', 'Barris servem de mesas.'),
      ],
      explanation: {
        lead: 'Carro que capota faz **un tonneau**: vira como um barril.',
        blocks: [
          block('Na estrada', 'Tomara que não.', [
            ['la voiture a fait trois **tonneaux**', 'o carro capotou três vezes'],
          ]),
        ],
      },
    }),
    s('fermenter', 'verb', {
      definition: 'se transformer grâce à la levure',
      definitionPt: 'transformar-se graças ao fermento',
      translationPt: 'fermentar', english: 'to ferment', topics: ['food'],
      examples: [
        x('La bière ____ depuis deux semaines.', 'fermente', 'A cerveja está fermentando há duas semanas.'),
        x('La pâte a ____ toute la nuit.', 'fermenté', 'A massa fermentou a noite toda.', 'pc'),
        x('Il faut laisser ____ au frais.', 'fermenter', 'É preciso deixar fermentar no fresco.', 'inf'),
      ],
      explanation: {
        lead: 'Fermento de padeiro é **la levure**; massa-mãe, **le levain**.',
        blocks: [
          block('Na padaria', 'Do verbo levantar.', [
            ['la **levure**', 'o fermento'],
          ]),
        ],
      },
    }),
    s('trinquer', 'verb', {
      definition: "lever son verre et le toucher avec celui d'un autre",
      definitionPt: 'levantar o copo e tocar no do outro',
      translationPt: 'brindar', english: 'to clink glasses', topics: ['greetings', 'food'],
      examples: [
        x('On ____ à la fin de la guerre !', 'trinque', 'Vamos brindar ao fim da guerra!'),
        x('Ils ont ____ avec les anciens ennemis.', 'trinqué', 'Eles brindaram com os antigos inimigos.', 'pc'),
        x('Il faut se regarder pour ____.', 'trinquer', 'É preciso se olhar para brindar.', 'inf'),
      ],
      explanation: {
        lead: 'Olho no olho, ou são sete anos de azar! E diga **santé !** ou **tchin-tchin !**',
        blocks: [
          block('O que dizer', 'De copo na mão.', [
            ['**santé** !', 'saúde!'],
          ]),
        ],
      },
    }),
    s('blonde', 'noun', {
      definition: 'bière claire ; aussi, femme aux cheveux jaunes',
      definitionPt: 'cerveja clara; também, mulher de cabelos amarelos',
      translationPt: 'loira', english: 'lager, blonde', gender: 'f', topics: ['food', 'people'],
      examples: [
        x("Une ____ bien fraîche, s'il vous plaît.", 'blonde', 'Uma loira bem gelada, por favor.'),
        x('La ____ au saxophone est ma cousine.', 'blonde', 'A loira do saxofone é minha prima.'),
        x('Trois ____ et un jus de pomme.', 'blondes', 'Três cervejas claras e um suco de maçã.'),
      ],
      explanation: {
        lead: 'No bar: **une blonde**, **une brune**, **une blanche**. São cervejas!',
        blocks: [
          block('No bar', 'De trigo.', [
            ['une **blanche**', 'uma cerveja de trigo'],
          ]),
        ],
      },
    }),
    s('saxophone', 'noun', {
      definition: 'instrument en métal inventé à Dinant',
      definitionPt: 'instrumento de metal inventado em Dinant',
      translationPt: 'saxofone', english: 'saxophone', gender: 'm', topics: ['music'],
      examples: [
        x('Il dort avec son ____.', 'saxophone', 'Ele dorme com o saxofone.'),
        x('Des ____ géants décorent le pont.', 'saxophones', 'Saxofones gigantes enfeitam a ponte.'),
        x('Joue-moi du ____ ce soir.', 'saxophone', 'Toque saxofone para mim esta noite.', 'i'),
      ],
      explanation: {
        lead: 'De **Sax**, o inventor, mais "phone", som. Na fala: **le saxo**.',
        blocks: [
          block('Curto', 'Entre músicos.', [
            ['elle joue du **saxo**', 'ela toca sax'],
          ]),
        ],
      },
    }),
    s('fanfare', 'noun', {
      definition: 'orchestre de rue avec des trompettes et des tambours',
      definitionPt: 'orquestra de rua com trompetes e tambores',
      translationPt: 'banda, fanfarra', english: 'brass band', gender: 'f', topics: ['music'],
      examples: [
        x('La ____ répète sous ma fenêtre.', 'fanfare', 'A banda ensaia debaixo da minha janela.'),
        x('Sept ____ et pas une note juste.', 'fanfares', 'Sete bandas e nem uma nota certa.'),
        x('Quelle ____ pour un petit retour !', 'fanfare', 'Que fanfarra para uma voltinha de nada!'),
      ],
      explanation: {
        lead: '**Un réveil en fanfare**: acordado de repente, com barulho.',
        blocks: [
          block('De manhã', 'Vizinho músico.', [
            ['un réveil en **fanfare**', 'um despertar barulhento'],
          ]),
        ],
      },
    }),
    s('inventeur', 'noun', {
      definition: 'personne qui crée une chose nouvelle',
      definitionPt: 'pessoa que cria uma coisa nova',
      translationPt: 'inventor', english: 'inventor', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ est né dans cette rue.", 'inventeur', 'O inventor nasceu nesta rua.', 'pc'),
        x('Les ____ dorment peu.', 'inventeurs', 'Os inventores dormem pouco.'),
        x('Une ____ a dessiné ce parapluie volant.', 'inventrice', 'Uma inventora desenhou este guarda-chuva voador.', 'pc'),
      ],
      explanation: {
        lead: 'Feminino **inventrice**. O verbo: **inventer**.',
        blocks: [
          block('Até mentira', 'O verbo.', [
            ['il **invente** des histoires', 'ele inventa histórias'],
          ]),
        ],
      },
    }),
    s('invention', 'noun', {
      definition: "chose nouvelle créée par quelqu'un",
      definitionPt: 'coisa nova criada por alguém',
      translationPt: 'invenção', english: 'invention', gender: 'f', topics: ['work'],
      examples: [
        x('Le parapluie, quelle belle ____ !', 'invention', 'O guarda-chuva, que bela invenção!'),
        x("Son ____ n'a servi à rien.", 'invention', 'A invenção dele não serviu para nada.', 'pc'),
        x('Trois ____ avant le petit-déjeuner.', 'inventions', 'Três invenções antes do café da manhã.'),
      ],
      explanation: {
        lead: "Mentira também: **c'est de l'invention !**",
        blocks: [
          block('Que mentira!', 'Sem patente.', [
            ["c'est de pure **invention**", 'é pura invenção'],
          ]),
        ],
      },
    }),
    s('brevet', 'noun', {
      definition: 'papier officiel qui protège une création ; aussi, examen à quinze ans',
      definitionPt: 'papel oficial que protege uma criação; também, exame aos quinze anos',
      translationPt: 'patente', english: 'patent', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('Il a déposé un ____ en 1846.', 'brevet', 'Ele registrou uma patente em 1846.', 'pc'),
        x('Sans ____, on te vole ton idée.', 'brevet', 'Sem patente, roubam a sua ideia.'),
        x('Ses ____ dorment dans un tiroir.', 'brevets', 'As patentes dele dormem numa gaveta.'),
      ],
      explanation: {
        lead: 'Na escola francesa, **le brevet** é a prova do fim do **collège**.',
        blocks: [
          block('Na escola', 'O primeiro diploma.', [
            ['passer le **brevet**', 'fazer a prova do fim do fundamental'],
          ]),
        ],
      },
    }),
    s('moqueur', 'adjective', {
      definition: 'qui rit des autres',
      definitionPt: 'que ri dos outros',
      translationPt: 'zombeteiro, gozador', english: 'mocking', topics: ['people', 'descriptions'],
      examples: [
        x('Un petit rire ____, là, derrière.', 'moqueur', 'Uma risadinha zombeteira, ali, atrás.'),
        x('Elle a un regard ____.', 'moqueur', 'Ela tem um olhar zombeteiro.'),
        x('Des musiciens ____ rient de sa trompette.', 'moqueurs', 'Músicos gozadores riem do trompete dele.'),
      ],
      explanation: {
        lead: 'De **se moquer de**. Feminino **moqueuse**.',
        blocks: [
          block('O verbo', 'E uma frase útil.', [
            ['tu te **moques** de moi ?', 'você está zombando de mim?'],
          ]),
        ],
      },
    }),
    s('persévérant', 'adjective', {
      definition: 'qui continue sans se décourager',
      definitionPt: 'que continua sem desanimar',
      translationPt: 'perseverante', english: 'persevering', topics: ['people', 'descriptions'],
      examples: [
        x('Sax était pauvre, mais ____.', 'persévérant', 'Sax era pobre, mas perseverante.', 'im'),
        x("Une élève ____ vaut de l'or.", 'persévérante', 'Uma aluna perseverante vale ouro.'),
        x('Restez ____, la fin approche.', 'persévérants', 'Continuem perseverantes, o fim se aproxima.', 'i'),
      ],
      explanation: {
        lead: 'Todos os "é" se dizem fechados: "pér-ssê-vê-rã".',
        blocks: [
          block('Primo teimoso', 'Quando exagera.', [
            ['il est **têtu**', 'ele é teimoso'],
          ]),
        ],
      },
    }),
    s('persévérance', 'noun', {
      definition: "qualité de celui qui n'abandonne pas",
      definitionPt: 'qualidade de quem não desiste',
      translationPt: 'perseverança', english: 'perseverance', gender: 'f', topics: ['people'],
      examples: [
        x('Avec de la ____, même le subjonctif cède.', 'persévérance', 'Com perseverança, até o subjuntivo cede.'),
        x('Sa ____ a payé.', 'persévérance', 'A perseverança dela valeu a pena.', 'pc'),
        x('Il faut de la ____ pour monter là-haut.', 'persévérance', 'É preciso perseverança para subir lá.'),
      ],
      explanation: {
        lead: '**-ance** = "-ança": **espérance**, **persévérance**, **alliance**.',
        blocks: [
          block('-ance', 'Troca pronta.', [
            ["l'espér**ance**, la conf**iance**", 'a esperança, a confiança'],
          ]),
        ],
      },
    }),
    s('maladroit', 'adjective', {
      definition: 'qui fait tomber les choses ; aussi, qui parle sans finesse',
      definitionPt: 'que deixa cair as coisas; também, que fala sem jeito',
      translationPt: 'desajeitado', english: 'clumsy', topics: ['people', 'descriptions'],
      antonym: ['adroit', 'habilidoso'],
      examples: [
        x('Je suis si ____ : pardon pour le vase !', 'maladroit', 'Sou tão desajeitado: desculpe pelo vaso!'),
        x('Une phrase ____, et le dîner est fini.', 'maladroite', 'Uma frase desajeitada, e acabou o jantar.'),
        x('Des danseurs ____ mais heureux.', 'maladroits', 'Dançarinos desajeitados, mas felizes.'),
      ],
      explanation: {
        lead: '**Mal** + **adroit**. E dentro, **droit**: a mão direita era a "boa".',
        blocks: [
          block('Duas mãos esquerdas', 'Com humor.', [
            ['avoir deux mains **gauches**', 'ter duas mãos esquerdas'],
          ]),
        ],
      },
    }),
    s('téléphérique', 'noun', {
      definition: 'cabine suspendue à un câble',
      definitionPt: 'cabine pendurada num cabo',
      translationPt: 'teleférico', english: 'cable car', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ monte en deux minutes.', 'téléphérique', 'O teleférico sobe em dois minutos.'),
        x("Ce ____ tremble, c'est normal ?", 'téléphérique', 'Este teleférico treme, é normal?'),
        x('Les ____ ferment quand il y a du vent.', 'téléphériques', 'Os teleféricos fecham quando venta.'),
      ],
      explanation: {
        lead: '"phé" soa "fê": "tê-lê-fê-rik". Nada a ver com telefone.',
        blocks: [
          block('Na neve', 'O parente.', [
            ['un **télésiège**', 'um teleférico de cadeirinha'],
          ]),
        ],
      },
    }),
    s('otage', 'noun', {
      definition: "personne qu'on garde de force pour obtenir quelque chose",
      definitionPt: 'pessoa presa à força para se conseguir algo',
      translationPt: 'refém', english: 'hostage', gender: 'm', topics: ['people'],
      examples: [
        x('Les ____ sont libres !', 'otages', 'Os reféns estão livres!'),
        x('Mon chat me prend en ____ à six heures.', 'otage', 'O meu gato me faz refém às seis.'),
        x('Un ____ a appris leur langue.', 'otage', 'Um refém aprendeu a língua deles.', 'pc'),
      ],
      explanation: {
        lead: '**Prendre en otage**: fazer refém. Outro **-age** masculino.',
        blocks: [
          block('O crime', 'Nos jornais.', [
            ["une prise d'**otages**", 'uma tomada de reféns'],
          ]),
        ],
      },
    }),
    s('blindé', 'adjective', {
      definition: 'protégé par une couche de métal',
      definitionPt: 'protegido por uma camada de metal',
      translationPt: 'blindado', english: 'armored', topics: ['descriptions'],
      examples: [
        x('Une porte ____ protège la recette.', 'blindée', 'Uma porta blindada protege a receita.'),
        x('Le camion ____ transporte des saxophones.', 'blindé', 'O caminhão blindado transporta saxofones.'),
        x('Des voitures ____ entourent le ministre.', 'blindées', 'Carros blindados cercam o ministro.'),
      ],
      explanation: {
        lead: 'Gíria: **c\'est blindé !** é "está lotado!".',
        blocks: [
          block('Lotado', 'Gíria do metrô.', [
            ['le bus est **blindé** !', 'o ônibus está lotado!'],
          ]),
        ],
      },
    }),
    s('héroïque', 'adjective', {
      definition: "très courageux, digne d'un héros",
      definitionPt: 'muito corajoso, digno de um herói',
      translationPt: 'heroico', english: 'heroic', topics: ['people', 'descriptions'],
      examples: [
        x('Un geste ____ : il a goûté ma soupe.', 'héroïque', 'Um gesto heroico: ele provou a minha sopa.', 'pc'),
        x('La défense ____ du dernier chocolat.', 'héroïque', 'A defesa heroica do último chocolate.'),
        x('Des marins ____ dans la tempête.', 'héroïques', 'Marinheiros heroicos na tempestade.'),
      ],
      explanation: {
        lead: '**Le héros** tem "h" aspirado, mas **l\'héroïne** e **l\'héroïque**, não!',
        blocks: [
          block('O "h" caprichoso', 'Ele e ela.', [
            ["**le** héros, **l'**héroïne", 'o herói, a heroína'],
          ]),
        ],
      },
    }),
    s('troupe', 'noun', {
      definition: "groupe de soldats ou d'acteurs",
      definitionPt: 'grupo de soldados ou de atores',
      translationPt: 'tropa, trupe', english: 'troop', gender: 'f', topics: ['people', 'work'],
      examples: [
        x('Les ____ traversent le pont.', 'troupes', 'As tropas atravessam a ponte.'),
        x('La ____ joue ce soir au théâtre.', 'troupe', 'A trupe se apresenta esta noite no teatro.'),
        x("Il parle à la ____ du haut d'un tonneau.", 'troupe', 'Ele fala à tropa do alto de um barril.'),
      ],
      explanation: {
        lead: 'Soldados ou atores: **la troupe**. Animais: **le troupeau**.',
        blocks: [
          block('De ovelhas', 'Uma sílaba a mais.', [
            ['un **troupeau** de moutons', 'um rebanho de ovelhas'],
          ]),
        ],
      },
    }),
    s('explosion', 'noun', {
      definition: "fait d'éclater avec un grand bruit",
      definitionPt: 'ato de estourar com grande barulho',
      translationPt: 'explosão', english: 'explosion', gender: 'f', topics: ['actions'],
      examples: [
        x('Une ____ dans la cuisine : mes œufs !', 'explosion', 'Uma explosão na cozinha: os meus ovos!'),
        x('On a entendu deux ____.', 'explosions', 'Ouvimos duas explosões.', 'pc'),
        x('Quelle ____ de couleurs !', 'explosion', 'Que explosão de cores!'),
      ],
      explanation: {
        lead: 'O verbo é **exploser**. De rir, **éclater de rire**.',
        blocks: [
          block('De raiva', 'Sem fogo.', [
            ['il va **exploser** !', 'ele vai explodir!'],
          ]),
        ],
      },
    }),
    s('bombe', 'noun', {
      definition: 'engin qui détruit tout ; aussi, récipient qui projette un liquide',
      definitionPt: 'engenho que destrói tudo; também, recipiente que lança um líquido',
      translationPt: 'bomba, spray', english: 'bomb', gender: 'f', topics: ['actions'],
      examples: [
        x('Une ____ de 1940 dort sous le jardin.', 'bombe', 'Uma bomba de 1940 dorme debaixo do jardim.'),
        x('Il a repeint son vélo à la ____.', 'bombe', 'Ele pintou a bicicleta com spray.', 'pc'),
        x('Des ____ à eau depuis le balcon !', 'bombes', 'Bombinhas de água da sacada!'),
      ],
      explanation: {
        lead: 'De posto ou de bicicleta não: essa é **une pompe**.',
        blocks: [
          block('No posto', 'A outra bomba.', [
            ['une **pompe** à essence', 'uma bomba de gasolina'],
          ]),
        ],
      },
    }),
    s('sergent', 'noun', {
      definition: 'militaire au-dessus des simples soldats',
      definitionPt: 'militar acima dos simples soldados',
      translationPt: 'sargento', english: 'sergeant', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ crie même au téléphone.', 'sergent', 'O sargento grita até no telefone.'),
        x('Notre ____ joue du triangle.', 'sergent', 'O nosso sargento toca triângulo.'),
        x('Deux ____ cherchent la chèvre.', 'sergents', 'Dois sargentos procuram a cabra.'),
      ],
      explanation: {
        lead: 'O "t" é mudo: "sér-jã". De bombeiros também há.',
        blocks: [
          block('A escada', 'De baixo para cima.', [
            ['soldat, **sergent**, lieutenant, capitaine', 'soldado, sargento, tenente, capitão'],
          ]),
        ],
      },
    }),
    s('colonel', 'noun', {
      definition: 'officier qui commande un régiment',
      definitionPt: 'oficial que comanda um regimento',
      translationPt: 'coronel', english: 'colonel', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ a perdu ses lunettes.', 'colonel', 'O coronel perdeu os óculos.', 'pc'),
        x('Un ____ à la retraite cultive des roses.', 'colonel', 'Um coronel aposentado cultiva rosas.'),
        x('Les ____ ne montent pas à pied.', 'colonels', 'Os coronéis não sobem a pé.'),
      ],
      explanation: {
        lead: 'Soa como se escreve, ao contrário do inglês: "kó-ló-nél".',
        blocks: [
          block('Sobremesa', 'Sorvete de limão com vodca!', [
            ["un **colonel**, s'il vous plaît", 'um colonel (sorvete de limão com vodca), por favor'],
          ]),
        ],
      },
    }),
    s('armistice', 'noun', {
      definition: 'accord pour arrêter la guerre',
      definitionPt: 'acordo para parar a guerra',
      translationPt: 'armistício', english: 'armistice', gender: 'm', topics: ['communication'],
      examples: [
        x("L'____ a été signé dans un wagon.", 'armistice', 'O armistício foi assinado num vagão.', 'pc'),
        x("Le jour de l'____, tout est fermé.", 'armistice', 'No dia do armistício, tudo está fechado.'),
        x('Signons un ____ pour la vaisselle.', 'armistice', 'Vamos assinar um armistício sobre a louça.', 'i'),
      ],
      explanation: {
        lead: 'Feriado na França e na Bélgica: **le 11 novembre**, desde 1918.',
        blocks: [
          block('No calendário', 'Dia de ficar em casa.', [
            ['le onze **novembre**', 'onze de novembro'],
          ]),
        ],
      },
    }),
    s('commandement', 'noun', {
      definition: 'fait de commander ; aussi, ordre de Dieu',
      definitionPt: 'ato de comandar; também, ordem de Deus',
      translationPt: 'comando, mandamento', english: 'command', gender: 'm', topics: ['actions', 'work'],
      examples: [
        x('Il a pris le ____ de la fanfare.', 'commandement', 'Ele assumiu o comando da banda.', 'pc'),
        x('Mon premier ____ : ne pas crier avant midi.', 'commandement', 'O meu primeiro mandamento: não gritar antes do meio-dia.'),
        x('Les dix ____, et un onzième pour rire.', 'commandements', 'Os dez mandamentos, e um décimo primeiro para rir.'),
      ],
      explanation: {
        lead: 'Pedido no restaurante é **une commande**; aqui, com **-ment**, é poder.',
        blocks: [
          block('No restaurante', 'Sem exército.', [
            ['passer une **commande**', 'fazer um pedido'],
          ]),
        ],
      },
    }),
    s('survoler', 'verb', {
      definition: 'passer au-dessus en avion ; aussi, lire trop vite',
      definitionPt: 'passar por cima de avião; também, ler rápido demais',
      translationPt: 'sobrevoar, ler por cima', english: 'to fly over', topics: ['transport', 'actions'],
      examples: [
        x('Un avion ____ le fleuve.', 'survole', 'Um avião sobrevoa o rio.'),
        x("J'ai ____ le contrat, hélas.", 'survolé', 'Li o contrato por cima, infelizmente.', 'pc'),
        x('On ne peut pas ____ la citadelle.', 'survoler', 'Não se pode sobrevoar a cidadela.', 'inf'),
      ],
      explanation: {
        lead: '**Sur** + **voler**. Aqui, voar mesmo, e não roubar!',
        blocks: [
          block('Voar ou roubar', 'O mesmo verbo.', [
            ["on m'a **volé** mon vélo", 'roubaram a minha bicicleta'],
          ]),
        ],
      },
    }),
    s('défensif', 'adjective', {
      definition: 'qui sert à se protéger',
      definitionPt: 'que serve para se proteger',
      translationPt: 'defensivo', english: 'defensive', topics: ['descriptions'],
      antonym: ['offensif', 'ofensivo'],
      examples: [
        x('Un mur ____ de deux mètres.', 'défensif', 'Um muro defensivo de dois metros.'),
        x('Pourquoi es-tu si ____ ce matin ?', 'défensive', 'Por que você está tão defensiva esta manhã?'),
        x('Des plans ____ sur une nappe.', 'défensifs', 'Planos defensivos numa toalha de mesa.'),
      ],
      explanation: {
        lead: '**-if**, **-ive**: "-ivo", "-iva". **Être sur la défensive**: estar na defensiva.',
        blocks: [
          block('Na defensiva', 'Sem exército.', [
            ['être sur la **défensive**', 'estar na defensiva'],
          ]),
        ],
      },
    }),
    s('offensif', 'adjective', {
      definition: 'qui attaque',
      definitionPt: 'que ataca',
      translationPt: 'ofensivo (que ataca)', english: 'offensive', topics: ['descriptions'],
      antonym: ['défensif', 'defensivo'],
      examples: [
        x('Un jeu très ____, trois buts en dix minutes.', 'offensif', 'Um jogo muito ofensivo, três gols em dez minutos.'),
        x('Une guerre ____ coûte cher.', 'offensive', 'Uma guerra ofensiva custa caro.'),
        x('Il a pris un ton ____.', 'offensif', 'Ele adotou um tom agressivo.', 'pc'),
      ],
      explanation: {
        lead: 'Só de ataque! Palavra que ofende é **offensant** ou **blessant**.',
        blocks: [
          block('Que machuca', 'A outra.', [
            ['des mots **blessants**', 'palavras ofensivas'],
          ]),
        ],
      },
    }),
    s('stratégie', 'noun', {
      definition: 'plan pour gagner',
      definitionPt: 'plano para ganhar',
      translationPt: 'estratégia', english: 'strategy', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x("Ma ____ : attendre qu'il ait faim.", 'stratégie', 'A minha estratégia: esperar que ele tenha fome.'),
        x('La ____ tient sur une serviette.', 'stratégie', 'A estratégia cabe num guardanapo.'),
        x('Deux ____, zéro soldat.', 'stratégies', 'Duas estratégias, zero soldados.'),
      ],
      explanation: {
        lead: 'O nome termina em "-ie", o adjetivo é **stratégique**.',
        blocks: [
          block('Lugar bom', 'Perto da mesa de doces.', [
            ['une position **stratégique**', 'uma posição estratégica'],
          ]),
        ],
      },
    }),
    s('boucherie', 'noun', {
      definition: 'magasin de viande ; aussi, massacre',
      definitionPt: 'loja de carne; também, massacre',
      translationPt: 'açougue, carnificina', english: "butcher's shop", gender: 'f', topics: ['places', 'food'],
      examples: [
        x('La ____ ouvre à sept heures.', 'boucherie', 'O açougue abre às sete.'),
        x('Cette bataille fut une vraie ____.', 'boucherie', 'Essa batalha foi uma verdadeira carnificina.'),
        x('Deux ____ dans la même rue.', 'boucheries', 'Dois açougues na mesma rua.'),
      ],
      explanation: {
        lead: 'Porco e embutidos, em outra loja: **la charcuterie**.',
        blocks: [
          block('A vizinha', 'Presuntos e patês.', [
            ['la **charcuterie**', 'a loja de frios'],
          ]),
        ],
      },
    }),
    s('embuscade', 'noun', {
      definition: 'attaque par surprise',
      definitionPt: 'ataque de surpresa',
      translationPt: 'emboscada', english: 'ambush', gender: 'f', topics: ['actions'],
      examples: [
        x('Une ____ près du pont !', 'embuscade', 'Uma emboscada perto da ponte!'),
        x('Il est tombé dans une ____ de cousins.', 'embuscade', 'Ele caiu numa emboscada de primos.', 'pc'),
        x('Les ____ se préparent en silence.', 'embuscades', 'As emboscadas se preparam em silêncio.'),
      ],
      explanation: {
        lead: 'Do italiano "bosque": esconder-se atrás das árvores.',
        blocks: [
          block('De tocaia', 'Gato e rato.', [
            ['le chat est en **embuscade**', 'o gato está de tocaia'],
          ]),
        ],
      },
    }),
    s('cessez-le-feu', 'noun', {
      definition: 'arrêt des combats',
      definitionPt: 'parada dos combates',
      translationPt: 'cessar-fogo', english: 'ceasefire', gender: 'm', topics: ['communication'],
      examples: [
        x('Le ____ commence à midi.', 'cessez-le-feu', 'O cessar-fogo começa ao meio-dia.'),
        x('Un ____ pour le dîner de Noël.', 'cessez-le-feu', 'Um cessar-fogo para a ceia de Natal.'),
        x('Le ____ a tenu trois semaines.', 'cessez-le-feu', 'O cessar-fogo durou três semanas.', 'pc'),
      ],
      explanation: {
        lead: 'É uma ordem que virou nome: "cessem o fogo!". Não muda no plural.',
        blocks: [
          block('A ordem', 'Do verbo **cesser**.', [
            ['**cessez** ce bruit !', 'parem com esse barulho!'],
          ]),
        ],
      },
    }),
    s('ravitailler', 'verb', {
      definition: "apporter à manger, à boire ou de l'essence",
      definitionPt: 'levar comida, bebida ou gasolina',
      translationPt: 'abastecer', english: 'to supply', topics: ['actions', 'food'],
      examples: [
        x('Un âne ____ la citadelle.', 'ravitaille', 'Um burro abastece a cidadela.'),
        x('On a ____ les coureurs en bananes.', 'ravitaillé', 'Abastecemos os corredores com bananas.', 'pc'),
        x('Il faut ____ la fanfare.', 'ravitailler', 'É preciso abastecer a banda.', 'inf'),
      ],
      explanation: {
        lead: 'Pôr gasolina no carro é mais simples: **faire le plein**.',
        blocks: [
          block('No posto', 'Tanque cheio.', [
            ['faire le **plein**', 'encher o tanque'],
          ]),
        ],
      },
    }),
    s('attaque', 'noun', {
      definition: "fait de se jeter sur quelqu'un ; aussi, crise soudaine",
      definitionPt: 'ato de se lançar sobre alguém; também, crise repentina',
      translationPt: 'ataque', english: 'attack', gender: 'f', topics: ['actions', 'health'],
      examples: [
        x("L'____ a échoué à cause de la pluie.", 'attaque', 'O ataque fracassou por causa da chuva.', 'pc'),
        x("À l'____ !", 'attaque', 'Ao ataque!'),
        x("Deux ____ de panique dans l'ascenseur.", 'attaques', 'Dois ataques de pânico no elevador.'),
      ],
      explanation: {
        lead: "Do coração é **une crise cardiaque**. **Être d'attaque**: estar em forma.",
        blocks: [
          block('Pronto para tudo', 'De manhã, com café.', [
            ["je suis d'**attaque** !", 'estou pronto para tudo!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Faire contre mauvaise fortune bon cœur', {
      definition: 'rester de bonne humeur quand tout va mal',
      definitionPt: 'Uma cama para três e uma lata de sardinha. Eles riem.',
      translationPt: 'fazer do limão uma limonada', english: 'To make the best of a bad situation', topics: ['feelings'],
      example: { text: 'Pas de lit ? Il faut faire contre mauvaise ____ bon cœur !', answer: 'fortune', wrong: ['fortunes', 'portion', 'force'], pt: 'Sem cama? É preciso fazer do limão uma limonada!' },
      explanation: {
        lead: 'Aqui, **fortune** é a sorte, e não o dinheiro.',
        blocks: [
          block('Improvisado', 'Outra sorte.', [
            ['un lit de **fortune**', 'uma cama improvisada'],
          ]),
        ],
      },
    }),
    p('Mettre les bouchées doubles', {
      definition: 'travailler deux fois plus vite',
      definitionPt: 'Faltam três dias, e o muro está pela metade.',
      translationPt: 'dobrar o ritmo', english: "To redouble one's efforts", topics: ['work'],
      example: { text: 'Le concert est demain : il faut mettre les ____ doubles.', answer: 'bouchées', wrong: ['bouchée', 'bouches', 'bouchons'], pt: 'O show é amanhã: é preciso dobrar o ritmo.' },
      explanation: {
        lead: 'Bocados em dobro para acabar antes.',
        blocks: [
          block('Bocado', 'O de verdade.', [
            ['une petite **bouchée**', 'um bocadinho'],
          ]),
        ],
      },
    }),
    p('Tirer des plans sur la comète', {
      definition: 'faire des projets impossibles',
      definitionPt: 'Ainda não vendeu um disco e já escolheu o iate.',
      translationPt: 'fazer castelos no ar', english: 'To build castles in the air', topics: ['communication'],
      example: { text: 'Arrête de tirer des ____ sur la comète et répète tes gammes.', answer: 'plans', wrong: ['plan', 'pleins', 'bancs'], pt: 'Pare de fazer castelos no ar e ensaie as suas escalas.' },
      explanation: {
        lead: 'Os planos deles vão até um cometa.',
        blocks: [
          block('Castelos', 'Também em francês, mas em outro país.', [
            ['bâtir des châteaux en **Espagne**', 'construir castelos na Espanha'],
          ]),
        ],
      },
    }),
    p('Monter au créneau', {
      definition: 'défendre une idée en public',
      definitionPt: 'Todos criticam o músico, e só um se levanta.',
      translationPt: 'sair em defesa', english: 'To step up to the plate', topics: ['communication'],
      example: { text: 'Quand on critique la fanfare, il faut monter au ____.', answer: 'créneau', wrong: ['créneaux', 'cadeau', 'crayon'], pt: 'Quando criticam a banda, é preciso sair em defesa.' },
      explanation: {
        lead: '**Le créneau** é o vão do muro do castelo, por onde se atira.',
        blocks: [
          block('Baliza', 'No carro!', [
            ['faire un **créneau**', 'fazer baliza'],
          ]),
        ],
      },
    }),
    p('Se tenir à carreau', {
      definition: 'rester très sage pour éviter les problèmes',
      definitionPt: 'O sargento está olhando. Ninguém respira.',
      translationPt: 'andar na linha', english: "To keep one's nose clean", topics: ['people'],
      example: { text: 'Devant le colonel, mieux vaut se tenir à ____.', answer: 'carreau', wrong: ['carreaux', 'cadeau', 'barreau'], pt: 'Diante do coronel, é melhor andar na linha.' },
      explanation: {
        lead: 'Do baralho: **carreau** é ouros. "Quem se guarda com ouros nunca fica capote."',
        blocks: [
          block('Naipes', 'Os quatro.', [
            ['pique, cœur, **carreau**, trèfle', 'espadas, copas, ouros, paus'],
          ]),
        ],
      },
    }),
    p("Avoir plus d'un tour dans son sac", {
      definition: 'être malin et avoir des solutions',
      definitionPt: 'O velho capitão sorri e tira uma corda da mochila.',
      translationPt: 'ter sempre um truque na manga', english: "To have a trick up one's sleeve", topics: ['people'],
      example: { text: "Pas d'échelle ? Il doit avoir plus d'un ____ dans son sac.", answer: 'tour', wrong: ['tours', 'jour', 'tout'], pt: 'Sem escada? Ele deve ter um truque na manga.' },
      explanation: {
        lead: 'Manga nossa, saco deles. O mesmo mágico.',
        blocks: [
          block('Tour', 'A volta e a torre.', [
            ['un **tour** de magie', 'um truque de mágica'],
          ]),
        ],
      },
    }),
    p('Baisser la garde', {
      definition: 'cesser de se protéger',
      definitionPt: 'Ele relaxou por um segundo, e o gato pulou na mesa.',
      translationPt: 'baixar a guarda', english: "To let one's guard down", topics: ['actions'],
      example: { text: 'Ne va pas baisser la ____ avant la fin !', answer: 'garde', wrong: ['gare', 'gardes', 'carte'], pt: 'Não vá baixar a guarda antes do fim!' },
      explanation: {
        lead: 'Do boxe e da esgrima, igual a nós.',
        blocks: [
          block('De plantão', 'Outra garde.', [
            ['la pharmacie de **garde**', 'a farmácia de plantão'],
          ]),
        ],
      },
    }),
    p('Passer comme une lettre à la poste', {
      definition: 'être accepté sans problème',
      definitionPt: 'Achei que ele ia reclamar. Nem piscou.',
      translationPt: 'passar sem problema nenhum', english: 'To go down without a hitch', topics: ['communication'],
      example: { text: 'Mon mensonge va passer comme une ____ à la poste.', answer: 'lettre', wrong: ['lettres', 'laitue', 'tête'], pt: 'A minha mentira vai passar sem problema nenhum.' },
      explanation: {
        lead: 'A frase é do tempo em que o correio era rápido.',
        blocks: [
          block('No correio', 'Hoje, com fila.', [
            ['poster une **lettre**', 'pôr uma carta no correio'],
          ]),
        ],
      },
    }),
    p('Enterrer la hache de guerre', {
      definition: 'se réconcilier après une longue dispute',
      definitionPt: 'As duas bandas tocaram juntas pela primeira vez.',
      translationPt: 'fazer as pazes', english: 'To bury the hatchet', topics: ['communication', 'people'],
      example: { text: 'Après dix ans, on va enterrer la ____ de guerre.', answer: 'hache', wrong: ['haches', 'tache', 'vache'], pt: 'Depois de dez anos, vamos fazer as pazes.' },
      explanation: {
        lead: '**La hache**: "h" aspirado, sem elisão. O machado vai para debaixo da terra.',
        blocks: [
          block('Machado', 'O de cortar lenha.', [
            ['couper du bois à la **hache**', 'cortar lenha com o machado'],
          ]),
        ],
      },
    }),
    p('Souffler un peu', {
      definition: 'se reposer un moment',
      definitionPt: 'Trezentos degraus, e ainda faltam cem.',
      translationPt: 'tomar um fôlego', english: 'To take a breather', topics: ['actions'],
      example: { text: "Asseyons-nous, j'ai besoin de ____ un peu.", answer: 'souffler', wrong: ['souffrir', 'souffle', 'siffler'], pt: 'Vamos sentar, preciso tomar um fôlego.' },
      explanation: {
        lead: '**Souffler** é soprar: vela, saxofone e cansaço.',
        blocks: [
          block('Aniversário', 'Faça um pedido.', [
            ['**souffler** les bougies', 'soprar as velinhas'],
          ]),
        ],
      },
    }),
    p('Avoir du mal à', {
      definition: 'trouver quelque chose difficile',
      definitionPt: 'O pote de geleia venceu mais uma vez.',
      translationPt: 'ter dificuldade para', english: 'To have trouble doing something', topics: ['actions'],
      example: { text: 'Je vais avoir du ____ à jouer sans saxophone.', answer: 'mal', wrong: ['mai', 'maux', 'malle'], pt: 'Vou ter dificuldade para tocar sem saxofone.' },
      explanation: {
        lead: 'Não dói: só é difícil. Dor é **avoir mal à**, sem "du".',
        blocks: [
          block('Com dor', 'Só um "du" a menos.', [
            ["j'ai **mal** au dos", 'estou com dor nas costas'],
          ]),
        ],
      },
    }),
    p("Au doigt et à l'œil", {
      definition: 'en obéissant tout de suite',
      definitionPt: 'Um olhar, e a banda inteira para.',
      translationPt: 'sem um pio, na hora', english: "At someone's beck and call", topics: ['people'],
      example: { text: "La chèvre lui obéit au doigt et à l'____.", answer: 'œil', wrong: ['yeux', 'œuf', 'seuil'], pt: 'A cabra obedece a ele na hora.' },
      explanation: {
        lead: 'Basta um dedo ou um olho: nenhuma palavra.',
        blocks: [
          block('Olho e olhos', 'O plural que assusta.', [
            ['un **œil**, deux **yeux**', 'um olho, dois olhos'],
          ]),
        ],
      },
    }),
    p('Crier victoire', {
      definition: "se réjouir trop tôt d'avoir gagné",
      definitionPt: 'Faltam cinco minutos, e ele já abre a cerveja.',
      translationPt: 'cantar vitória', english: 'To declare victory', topics: ['communication'],
      example: { text: 'Trois notes justes ! Mais il est trop tôt pour crier ____.', answer: 'victoire', wrong: ['victoires', 'histoire', 'victime'], pt: 'Três notas certas! Mas é cedo para cantar vitória.' },
      explanation: {
        lead: 'Nós cantamos; eles gritam. Em ambos os casos, espere o fim.',
        blocks: [
          block('Antes da hora', 'Outro animal.', [
            ["vendre la peau de l'**ours**", 'vender a pele do urso'],
          ]),
        ],
      },
    }),
    p('Faire la paix', {
      definition: 'arrêter de se disputer',
      definitionPt: 'Os irmãos trocam um pedaço de chocolate.',
      translationPt: 'fazer as pazes', english: 'To make peace', topics: ['communication', 'people'],
      example: { text: 'Prends mon dessert et essayons de faire la ____.', answer: 'paix', wrong: ['pays', 'peau', 'paire'], pt: 'Pegue a minha sobremesa e vamos tentar fazer as pazes.' },
      explanation: {
        lead: 'Singular em francês: "fazer **a** paz".',
        blocks: [
          block('Sossego', 'O pedido.', [
            ['laisse-moi en **paix** !', 'me deixe em paz!'],
          ]),
        ],
      },
    }),
    p('Tenir bon', {
      definition: 'résister sans céder',
      definitionPt: 'Vento, chuva, joelho doendo, e ninguém volta.',
      translationPt: 'aguentar firme', english: 'To hold on', topics: ['actions'],
      example: { text: 'Plus que vingt marches, il faut tenir ____ !', answer: 'bon', wrong: ['bonne', 'bien', 'bons'], pt: 'Só mais vinte degraus, é preciso aguentar firme!' },
      explanation: {
        lead: '**Bon** aqui não muda: **elle tient bon**, **elles tiennent bon**.',
        blocks: [
          block('Segure!', 'No corrimão.', [
            ['**tenez** la rampe', 'segurem o corrimão'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('dinant-telepherique', 'Panne dans le téléphérique', {
      cefr: 'B2',
      summaryPt: 'No teleférico: parado no ar, com um saxofone e um sanduíche',
      topics: ['transport', 'music'],
      dialogue: {
        scene: "Le téléphérique s'arrête entre la ville et la citadelle. Tu n'es pas seul.",
        scenePt: 'O teleférico para entre a cidade e a cidadela. Você não está sozinho.',
        partner: { name: 'Adèle, saxophoniste', icon: '🎷' },
        turns: [
          { speaker: 'them', text: "Oh ! On s'est arrêtés, non ?", pt: 'Oh! A gente parou, não?' },
          { speaker: 'you', text: "Ce ____ tremble, c'est normal ?", answer: 'téléphérique', wrong: ['téléphériques', 'téléphone', 'température'], pt: 'Este teleférico treme, é normal?' },
          { speaker: 'them', text: "Une fois sur trois, oui. J'habite ici.", pt: 'Uma em cada três vezes, sim. Eu moro aqui.' },
          { speaker: 'you', text: "Et ça dure longtemps, d'habitude ?", pt: 'E costuma demorar muito?', wrong: ["Et ça dure longue, d'habitude ?", "Et ça dures longtemps, d'habitude ?", "Et ça dure long temps, d'habit ?"] },
          { speaker: 'them', text: "Entre deux minutes et... l'heure du dîner.", pt: 'Entre dois minutos e... a hora do jantar.' },
          { speaker: 'you', text: "J'ai un sandwich. Pas de lit ? Il faut faire contre mauvaise ____ bon cœur !", answer: 'fortune', wrong: ['fortunes', 'portion', 'force'], pt: 'Tenho um sanduíche. Sem cama? É preciso fazer do limão uma limonada!' },
          { speaker: 'them', text: "Merci ! Moi, j'ai un saxophone. On échange ?", pt: 'Obrigada! Eu tenho um saxofone. Vamos trocar?' },
          { speaker: 'you', text: 'Je ne sais pas jouer du tout !', pt: 'Eu não sei tocar nada!', wrong: ['Je ne sais pas jouer de tout !', 'Je ne connais pas jouer du tout !', 'Je sais ne pas jouer du tout !'] },
          { speaker: 'them', text: 'Souffle ici. Doucement. Non, plus fort !', pt: 'Sopre aqui. Devagar. Não, mais forte!' },
          { speaker: 'you', text: 'Je suis si ____ : pardon pour le vase !', answer: 'maladroit', wrong: ['maladroite', 'maladroits', 'maladie'], pt: 'Sou tão desajeitado: desculpe pelo vaso!' },
          { speaker: 'them', text: "Quel vase ? Il n'y a pas de vase ici ! Recommence.", pt: 'Que vaso? Não há vaso aqui! De novo.' },
          { speaker: 'you', text: "Pouêt ! Tu as entendu ? C'était une note !", pt: 'Fom! Você ouviu? Foi uma nota!', wrong: ["Pouêt ! Tu as entendre ? C'était une note !", "Pouêt ! Tu es entendu ? C'était une note !", "Pouêt ! Tu as entendu ? C'était un note !"] },
          { speaker: 'them', text: 'Bravo ! On aurait dit une vache, mais une jolie vache.', pt: 'Parabéns! Parecia uma vaca, mas uma vaca bonita.' },
          { speaker: 'you', text: 'Il faut de la ____ pour monter là-haut.', answer: 'persévérance', wrong: ['persévérances', 'performance', 'personnage'], pt: 'É preciso perseverança para subir lá.' },
          { speaker: 'them', text: "Dommage, on n'a même pas à marcher !", pt: 'Que pena, a gente nem precisa andar!' },
          { speaker: 'you', text: 'Regarde, tout le monde nous filme, en bas.', pt: 'Olhe, todo mundo está nos filmando lá embaixo.', wrong: ['Regarde, tout le monde nous filment, en bas.', 'Regarde, tout le monde filme nous, en bas.', 'Regarde, tous le monde nous filme, en bas.'] },
          { speaker: 'them', text: 'Alors, on leur fait un concert ! Trois, quatre...', pt: 'Então, vamos fazer um show para eles! Três, quatro...' },
          { speaker: 'you', text: 'Joue-moi du ____ ce soir. Moi, je tape sur la vitre !', answer: 'saxophone', wrong: ['saxophones', 'saison', 'sapin'], pt: 'Toque saxofone para mim esta noite. Eu bato no vidro!' },
          { speaker: 'them', text: 'Ça repart ! Ils applaudissent, regarde !', pt: 'Voltou a andar! Estão aplaudindo, olhe!' },
          { speaker: 'you', text: 'Dommage, je commençais à aimer ça.', pt: 'Que pena, eu estava começando a gostar.', wrong: ['Dommage, je commençait à aimer ça.', 'Dommage, je commençais aimer ça.', 'Dommage, je commencer à aimer ça.'] },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Le capitaine Biquette dit que la musique est inutile en temps de paix : il lui faut une guerre. Toi, tu n'es pas d'accord.",
      scenePt: 'O capitão Biquette diz que a música é inútil em tempo de paz: ele precisa de uma guerra. Você discorda.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Halte ! Mot de passe !', pt: 'Alto! A senha!' },
        { speaker: 'you', text: 'Euh... saxophone ?', pt: 'É... saxofone?', wrong: ['Euh... le saxophone est ?', 'Euh... saxophoner ?', 'Euh... une saxophone ?'] },
        { speaker: 'them', text: "Entrez. Je m'ennuie, soldat. Une fanfare a besoin d'une guerre.", pt: 'Entre. Estou entediado, soldado. Uma banda precisa de uma guerra.' },
        { speaker: 'you', text: "Capitaine, le jour de l'____, tout est fermé.", answer: 'armistice', wrong: ['armistices', 'artiste', 'article'], pt: 'Capitão, no dia do armistício, tudo está fechado.' },
        { speaker: 'them', text: 'Et ce jour-là, on joue ! Vous voyez !', pt: 'E nesse dia a gente toca! Está vendo?' },
        { speaker: 'you', text: 'On joue parce que la guerre est finie !', pt: 'Toca-se porque a guerra acabou!', wrong: ['On joue parce que la guerre est fini !', 'On joue pourquoi la guerre est finie !', 'On jouer parce que la guerre est finie !'] },
        { speaker: 'them', text: 'Hmm. Bien visé. Mais la paix, ça ne fait pas de bruit.', pt: 'Hum. Boa mira. Mas a paz não faz barulho.' },
        { speaker: 'you', text: 'On ____ à la fin de la guerre ! Ça, ça fait du bruit !', answer: 'trinque', wrong: ['trinquent', 'trinquer', 'trinquons'], pt: 'Vamos brindar ao fim da guerra! Isso faz barulho!' },
        { speaker: 'them', text: "Je n'ai que de l'eau. Un soldat ne boit pas à midi.", pt: 'Só tenho água. Um soldado não bebe ao meio-dia.' },
        { speaker: 'you', text: 'On a dansé toute la nuit de la ____. Votre fanfare était là ?', answer: 'Libération', wrong: ['Libérations', 'Liberté', 'Génération'], pt: 'Dançamos a noite inteira da Libertação. A sua banda estava lá?' },
        { speaker: 'them', text: "Mon grand-père ! Il a joué jusqu'à l'aube, sans chaussures.", pt: 'O meu avô! Ele tocou até o amanhecer, descalço.' },
        { speaker: 'you', text: 'Vous voyez, la fête vaut mieux que la bataille.', pt: 'Está vendo? A festa vale mais que a batalha.', wrong: ['Vous voyez, la fête vaut meilleur que la bataille.', 'Vous voyez, la fête vaux mieux que la bataille.', 'Vous voyer, la fête vaut mieux que la bataille.'] },
        { speaker: 'them', text: 'Mais alors, contre qui je me bats, moi ?', pt: 'Mas então, contra quem eu luto?' },
        { speaker: 'you', text: 'Sept ____ et pas une note juste.', answer: 'fanfares', wrong: ['fanfare', 'fantômes', 'façades'], pt: 'Sete bandas e nem uma nota certa.' },
        { speaker: 'them', text: "Aïe. Ça, c'est une déclaration de guerre !", pt: 'Ai. Isso é uma declaração de guerra!' },
        { speaker: 'you', text: "Contre les fausses notes, oui ! À l'attaque !", pt: 'Contra as notas erradas, sim! Ao ataque!', wrong: ["Contre les faux notes, oui ! À l'attaque !", 'Contre les fausses notes, oui ! Au attaque !', "Contre des les fausses notes, oui ! À l'attaque !"] },
        { speaker: 'them', text: "Un ennemi invisible... J'aime ça. Et ma stratégie ?", pt: 'Um inimigo invisível... Gostei. E a minha estratégia?' },
        { speaker: 'you', text: 'Le concert est demain : il faut mettre les ____ doubles.', answer: 'bouchées', wrong: ['bouchée', 'bouches', 'bouchons'], pt: 'O show é amanhã: é preciso dobrar o ritmo.' },
        { speaker: 'them', text: 'Demain ? Alors, répétition à cinq heures !', pt: 'Amanhã? Então, ensaio às cinco da manhã!' },
        { speaker: 'you', text: 'Du matin ?! Je ____, prends le dernier chocolat.', answer: 'capitule', wrong: ['capitulent', 'capituler', 'capitulons'], pt: 'Da manhã?! Eu me rendo, pegue o último chocolate.' },
        { speaker: 'them', text: 'Six heures. Et je garde le chocolat. Rompez !', pt: 'Às seis. E eu fico com o chocolate. Dispensado!' },
      ],
    },
    {
      scene: 'Deux fanfares veulent jouer sur le pont à la même heure. Tu négocies la paix avec le capitaine.',
      scenePt: 'Duas bandas querem tocar na ponte na mesma hora. Você negocia a paz com o capitão.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Alerte ! La fanfare de Namur est sur mon pont !', pt: 'Alerta! A banda de Namur está na minha ponte!' },
        { speaker: 'you', text: 'Combien sont-ils ?', pt: 'Quantos eles são?', wrong: ['Combien ils sont-ils ?', 'Combien est-ils ?', 'Comment sont-ils nombreux ?'] },
        { speaker: 'them', text: "Trente ! Avec deux tubas. C'est une invasion.", pt: 'Trinta! Com duas tubas. É uma invasão.' },
        { speaker: 'you', text: 'Ne va pas baisser la ____ avant la fin !', answer: 'garde', wrong: ['gare', 'gardes', 'carte'], pt: 'Não vá baixar a guarda antes do fim!' },
        { speaker: 'them', text: "Exactement ! Je prépare une embuscade. À l'eau froide.", pt: 'Exatamente! Estou preparando uma emboscada. Com água fria.' },
        { speaker: 'you', text: "Attendez ! Demandez-leur d'abord ce qu'ils veulent.", pt: 'Espere! Pergunte primeiro o que eles querem.', wrong: ["Attendez ! Demandez-les d'abord ce qu'ils veulent.", "Attendez ! Demandez-leur d'abord ce qui ils veulent.", "Attendez ! Demandez-leur d'abord quoi ils veulent."] },
        { speaker: 'them', text: "Parler avec l'ennemi ? Et s'ils jouent mieux que nous ?", pt: 'Falar com o inimigo? E se eles tocarem melhor que nós?' },
        { speaker: 'you', text: 'Les ____ arrivent par le nord. Regardez, ils ont de la bière !', answer: 'alliés', wrong: ['allié', 'algues', 'allergies'], pt: 'Os aliados chegam pelo norte. Olhe, eles têm cerveja!' },
        { speaker: 'them', text: "De la bière d'abbaye ? Laquelle ?", pt: 'Cerveja de abadia? Qual?' },
        { speaker: 'you', text: "Trois ____ et un jus de pomme. Le jus, c'est pour vous.", answer: 'blondes', wrong: ['blonde', 'blagues', 'blés'], pt: 'Três cervejas claras e um suco de maçã. O suco é para o senhor.' },
        { speaker: 'them', text: 'Je... Bon. Leur chef arrive. Que dois-je dire ?', pt: 'Eu... Bom. O chefe deles está vindo. O que devo dizer?' },
        { speaker: 'you', text: 'Bonjour, pour commencer. Et tendez la main.', pt: 'Bom dia, para começar. E estenda a mão.', wrong: ['Bonjour, pour commencer. Et tendre la main.', 'Bonjour, pour commencé. Et tendez la main.', 'Bonjour, pour commencer. Et tendez le main.'] },
        { speaker: 'them', text: "Bonjour... Il dit qu'il connaissait mon grand-père !", pt: 'Bom dia... Ele diz que conhecia o meu avô!' },
        { speaker: 'you', text: 'Sa grand-mère était dans la ____. Peut-être avec lui !', answer: 'Résistance', wrong: ['Résistances', 'Résultat', 'Reste'], pt: 'A avó dela fazia parte da Resistência. Talvez com ele!' },
        { speaker: 'them', text: "Il pleure. Je pleure. C'est très mauvais pour l'uniforme.", pt: 'Ele está chorando. Eu estou chorando. É péssimo para o uniforme.' },
        { speaker: 'you', text: 'Après dix ans, on va enterrer la ____ de guerre.', answer: 'hache', wrong: ['haches', 'tache', 'vache'], pt: 'Depois de dez anos, vamos fazer as pazes.' },
        { speaker: 'them', text: 'Dix ans ? Trente-deux ! Une histoire de tambour volé.', pt: 'Dez anos? Trinta e dois! Uma história de tambor roubado.' },
        { speaker: 'you', text: 'Et si vous jouiez ensemble, ce soir ?', pt: 'E se vocês tocassem juntos esta noite?', wrong: ['Et si vous joueriez ensemble, ce soir ?', 'Et si vous jouez ensembles, ce soir ?', 'Et si vous jouerez ensemble, ce soir ?'] },
        { speaker: 'them', text: 'Soixante musiciens sur un pont ? Il va tomber !', pt: 'Sessenta músicos numa ponte? Ela vai cair!' },
        { speaker: 'you', text: "Quatre cents marches jusqu'à la ____. Là-haut, il y a de la place !", answer: 'citadelle', wrong: ['citadelles', 'ciel', 'cierge'], pt: 'Quatrocentos degraus até a cidadela. Lá em cima há espaço!' },
        { speaker: 'them', text: "Quatre cents marches avec deux tubas... J'adore. En avant !", pt: 'Quatrocentos degraus com duas tubas... Adorei. Avante!' },
        { speaker: 'you', text: 'Le ____ monte en deux minutes. Moi, je monte comme ça.', answer: 'téléphérique', wrong: ['téléphériques', 'téléphone', 'température'], pt: 'O teleférico sobe em dois minutos. Eu subo assim.' },
        { speaker: 'them', text: 'Lâcheur ! Garde-moi une place.', pt: 'Fujão! Guarde um lugar para mim.' },
      ],
    },
  ],
}
