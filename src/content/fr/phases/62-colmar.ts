import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 62: Colmar. Crooked half-timbered houses: moving in, fixing things and good neighbours.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:12'].boss

export const phase62: Phase = {
  id: 'fr:b2:12',
  number: 62,
  cefr: 'B2',
  city: 'Colmar',
  region: 'França',
  arrival: 'As casas daqui são tortas, coloridas e apoiadas umas nas outras, como amigos voltando de uma festa. Um homem de capacete mede uma parede e balança a cabeça, encantado. O micro-ônibus se inclina um pouco, para combinar.',
  senses: [
    s('rénover', 'verb', {
      definition: 'remettre à neuf un bâtiment',
      definitionPt: 'deixar um prédio como novo',
      translationPt: 'reformar', english: 'to renovate', topics: ['actions', 'home'],
      examples: [
        x('Il ____ la même maison depuis dix ans.', 'rénove', 'Ele reforma a mesma casa há dez anos.'),
        x('On a ____ la façade en rose.', 'rénové', 'Reformamos a fachada em rosa.', 'pc'),
        x('Acheter pour ____, quelle folie !', 'rénover', 'Comprar para reformar, que loucura!', 'inf'),
      ],
      explanation: {
        lead: 'Falso amigo: **réformer** é mudar a lei. Casa se **rénove**.',
        blocks: [
          block('Na placa', 'Paciência, vizinhos.', [
            ['fermé pour **travaux**', 'fechado para reforma'],
          ]),
        ],
      },
    }),
    s('percher', 'verb', {
      definition: 'placer en haut',
      definitionPt: 'pôr no alto',
      translationPt: 'empoleirar', english: 'to perch', topics: ['actions', 'animals'],
      examples: [
        x("Le chat ____ ses jouets sur l'armoire.", 'perche', 'O gato empoleira os brinquedos em cima do guarda-roupa.'),
        x('On a ____ la maison sur la colline.', 'perché', 'Empoleiraram a casa na colina.', 'pc'),
        x('Qui a pu ____ une vache là-haut ?', 'percher', 'Quem conseguiu pôr uma vaca lá em cima?', 'inf'),
      ],
      explanation: {
        lead: 'Quase sempre **perché**: **un village perché**, no alto do morro.',
        blocks: [
          block('Na lua', 'Gíria carinhosa.', [
            ['il est un peu **perché**', 'ele é meio aéreo'],
          ]),
        ],
      },
    }),
    s('héberger', 'verb', {
      definition: "recevoir quelqu'un chez soi pour dormir",
      definitionPt: 'receber alguém em casa para dormir',
      translationPt: 'hospedar', english: 'to put up', topics: ['actions', 'home'],
      examples: [
        x('Elle ____ trois cousins et un perroquet.', 'héberge', 'Ela hospeda três primos e um papagaio.'),
        x('Un inconnu nous a ____ une nuit.', 'hébergés', 'Um desconhecido nos hospedou por uma noite.', 'pc'),
        x("Tu peux m'____ ce week-end ?", 'héberger', 'Você pode me hospedar neste fim de semana?', 'inf'),
      ],
      explanation: {
        lead: "**Un hébergement**: hospedagem. O de sites também é **l'hébergement**!",
        blocks: [
          block('Na internet', 'Seu site também dorme em algum lugar.', [
            ['un **hébergeur** de sites', 'um provedor de hospedagem', 'œ̃n‿ebɛʁʒœʁ də sit'],
          ]),
        ],
      },
    }),
    s('poutre', 'noun', {
      definition: 'longue pièce de bois qui tient le toit',
      definitionPt: 'peça comprida de madeira que segura o telhado',
      translationPt: 'viga', english: 'beam', gender: 'f', topics: ['home'],
      examples: [
        x('Attention à la ____ ! Trop tard.', 'poutre', 'Cuidado com a viga! Tarde demais.'),
        x('Les ____ ont quatre cents ans.', 'poutres', 'As vigas têm quatrocentos anos.'),
        x('Le chat dort sur la ____.', 'poutre', 'O gato dorme em cima da viga.'),
      ],
      explanation: {
        lead: 'Anúncio de apartamento: **poutres apparentes**, vigas à mostra. E o aluguel sobe.',
        blocks: [
          block('No anúncio', 'Mais cem euros por mês.', [
            ['**poutres** apparentes', 'vigas à mostra'],
          ]),
        ],
      },
    }),
    s('charpente', 'noun', {
      definition: "structure de bois ou de métal d'un toit",
      definitionPt: 'estrutura de madeira ou metal de um telhado',
      translationPt: 'estrutura do telhado', english: 'framework', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ craque la nuit.', 'charpente', 'A estrutura do telhado estala à noite.'),
        x('Une ____ sans un seul clou !', 'charpente', 'Uma estrutura de telhado sem um único prego!'),
        x("Les ____ d'ici ressemblent à des bateaux.", 'charpentes', 'As estruturas dos telhados daqui parecem barcos.'),
      ],
      explanation: {
        lead: 'Quem faz é **le charpentier**, a profissão de são José e de Mestre Quentin.',
        blocks: [
          block('O ofício', 'Você vai conhecer um em Paris.', [
            ['un maître **charpentier**', 'um mestre carpinteiro'],
          ]),
        ],
      },
    }),
    s('toiture', 'noun', {
      definition: "ensemble du toit d'une maison",
      definitionPt: 'conjunto do telhado de uma casa',
      translationPt: 'telhado', english: 'roofing', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ fuit au-dessus du lit.', 'toiture', 'O telhado tem goteira em cima da cama.'),
        x('Il refait toutes les ____, sauf la sienne.', 'toitures', 'Ele refaz todos os telhados, menos o dele.'),
        x('Une ____ de tuiles vernies et colorées.', 'toiture', 'Um telhado de telhas vitrificadas e coloridas.'),
      ],
      explanation: {
        lead: '**Le toit** é o que você vê; **la toiture**, a palavra do orçamento.',
        blocks: [
          block('No dia a dia', 'Mais curto.', [
            ['un chat sur le **toit**', 'um gato no telhado'],
          ]),
        ],
      },
    }),
    s('pignon', 'noun', {
      definition: 'haut du mur en triangle sous le toit',
      definitionPt: 'alto da parede em triângulo debaixo do telhado',
      translationPt: 'empena', english: 'gable', gender: 'm', topics: ['home'],
      examples: [
        x('Une cigogne vit sur le ____.', 'pignon', 'Uma cegonha mora na empena.'),
        x('Les ____ se touchent presque.', 'pignons', 'As empenas quase se tocam.'),
        x('On a peint un poisson sur le ____.', 'pignon', 'Pintaram um peixe na empena.', 'pc'),
      ],
      explanation: {
        lead: '**Avoir pignon sur rue**: ser um comércio conhecido e respeitado.',
        blocks: [
          block('No pesto', 'Outro pignon!', [
            ['des **pignons** de pin', 'pinoli'],
          ]),
        ],
      },
    }),
    s('colombage', 'noun', {
      definition: 'façon de construire avec du bois visible dans les murs',
      definitionPt: 'jeito de construir com madeira visível nas paredes',
      translationPt: 'enxaimel', english: 'half-timbering', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ tient mieux que mon bureau.', 'colombage', 'O enxaimel aguenta melhor que a minha escrivaninha.'),
        x('Des maisons à ____ roses et vertes.', 'colombages', 'Casas de enxaimel rosa e verdes.'),
        x('Le ____ de cette façade date de 1537.', 'colombage', 'O enxaimel desta fachada é de 1537.'),
      ],
      explanation: {
        lead: 'Se você conhece Blumenau, já viu: é o mesmo desenho.',
        blocks: [
          block('No guia', 'Sempre no plural.', [
            ['une maison à **colombages**', 'uma casa enxaimel'],
          ]),
        ],
      },
    }),
    s('enseigne', 'noun', {
      definition: "panneau d'un magasin",
      definitionPt: 'placa de uma loja',
      translationPt: 'letreiro, placa', english: 'shop sign', gender: 'f', topics: ['places', 'money'],
      examples: [
        x("L'____ grince comme dans un western.", 'enseigne', 'A placa range como num faroeste.'),
        x('Une ____ en forme de cochon volant.', 'enseigne', 'Uma placa em forma de porco voador.'),
        x('Les ____ en fer sont du dessinateur Hansi.', 'enseignes', 'As placas de ferro são do desenhista Hansi.'),
      ],
      explanation: {
        lead: 'Do verbo **enseigner**, ensinar? Primos: os dois "mostram com sinais".',
        blocks: [
          block('Na mesma situação', 'Expressão útil.', [
            ['on est logés à la même **enseigne**', 'estamos no mesmo barco'],
          ]),
        ],
      },
    }),
    s('canal', 'noun', {
      definition: "rivière creusée par l'homme ; aussi, voie de communication",
      definitionPt: 'rio cavado pelo homem; também, via de comunicação',
      translationPt: 'canal', english: 'canal', gender: 'm', topics: ['places', 'nature'],
      examples: [
        x('Le ____ reflète les maisons de travers.', 'canal', 'O canal reflete as casas tortas.'),
        x('On a fait tomber les clés dans le ____.', 'canal', 'Deixamos cair as chaves no canal.', 'pc'),
        x('Deux ____ se croisent près du marché.', 'canaux', 'Dois canais se cruzam perto do mercado.'),
      ],
      explanation: {
        lead: 'Plural **canaux**. O de TV é **une chaîne**.',
        blocks: [
          block('Na TV', 'Troque aí.', [
            ['changer de **chaîne**', 'trocar de canal'],
          ]),
        ],
      },
    }),
    s('voisinage', 'noun', {
      definition: "gens et maisons d'à côté",
      definitionPt: 'pessoas e casas ao lado',
      translationPt: 'vizinhança', english: 'neighborhood', gender: 'm', topics: ['home', 'people'],
      examples: [
        x('Tout le ____ entend ta perceuse.', 'voisinage', 'A vizinhança inteira ouve a sua furadeira.'),
        x('Il y a un four à pain dans le ____.', 'voisinage', 'Há um forno de pão na vizinhança.'),
        x('Un conflit de ____ pour un poulet.', 'voisinage', 'Uma briga de vizinhança por causa de um frango.'),
      ],
      explanation: {
        lead: 'Mais um **-age** masculino, de **voisin**.',
        blocks: [
          block('O começo', 'A pessoa.', [
            ['la **voisine** du dessus', 'a vizinha de cima'],
          ]),
        ],
      },
    }),
    s('choucroute', 'noun', {
      definition: 'chou fermenté servi avec des saucisses',
      definitionPt: 'repolho fermentado servido com salsichas',
      translationPt: 'chucrute', english: 'sauerkraut', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ arrive, poussez les verres !', 'choucroute', 'O chucrute está chegando, afastem os copos!'),
        x('Une ____ pour deux nourrit six personnes.', 'choucroute', 'Um chucrute para dois alimenta seis pessoas.'),
        x('Il existe des ____ de poisson.', 'choucroutes', 'Existem chucrutes de peixe.'),
      ],
      explanation: {
        lead: 'Penteado armado com muito laquê também é **une choucroute**!',
        blocks: [
          block('Nada a ver', 'Expressão divertida.', [
            ['aucun rapport avec la **choucroute**', 'não tem nada a ver com o assunto'],
          ]),
        ],
      },
    }),
    s('saucisse', 'noun', {
      definition: 'viande hachée dans une peau fine',
      definitionPt: 'carne moída dentro de uma pele fina',
      translationPt: 'salsicha, linguiça', english: 'sausage', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ dépasse du pain des deux côtés.', 'saucisse', 'A salsicha sai do pão dos dois lados.'),
        x('Six ____ et pas une seule carotte.', 'saucisses', 'Seis salsichas e nem uma cenoura.'),
        x('Le chien suit la ____ du regard.', 'saucisse', 'O cachorro segue a salsicha com os olhos.'),
      ],
      explanation: {
        lead: '**Un chien saucisse** é o... salsicha! Seco e fatiado, é **le saucisson**.',
        blocks: [
          block('O cachorro', 'Igual ao nosso apelido.', [
            ['un chien **saucisse**', 'um cachorro salsicha'],
          ]),
        ],
      },
    }),
    s('vendange', 'noun', {
      definition: 'récolte du raisin',
      definitionPt: 'colheita da uva',
      translationPt: 'vindima', english: 'grape harvest', gender: 'f', topics: ['nature', 'food'],
      examples: [
        x("La ____ commence avant l'aube.", 'vendange', 'A vindima começa antes do amanhecer.'),
        x('On fait les ____ entre amis.', 'vendanges', 'A gente faz a vindima entre amigos.'),
        x('Après la ____, personne ne sent son dos.', 'vendange', 'Depois da vindima, ninguém sente as costas.'),
      ],
      explanation: {
        lead: 'No plural é a estação: **les vendanges**, em setembro.',
        blocks: [
          block('Trabalho de férias', 'Com dor nas costas.', [
            ['faire les **vendanges**', 'trabalhar na vindima'],
          ]),
        ],
      },
    }),
    s('pastel', 'noun', {
      definition: 'couleur douce ; aussi, crayon de couleur',
      definitionPt: 'cor suave; também, lápis de cor',
      translationPt: 'pastel (cor)', english: 'pastel', gender: 'm', topics: ['descriptions', 'hobbies'],
      examples: [
        x('Un dessin au ____, tout en poussière bleue.', 'pastel', 'Um desenho a pastel, todo em poeira azul.'),
        x('La maison passe du rouge au ____.', 'pastel', 'A casa passa do vermelho ao pastel.'),
        x('Des ____ cassés au fond de la boîte.', 'pastels', 'Pastéis quebrados no fundo da caixa.'),
      ],
      explanation: {
        lead: 'O de feira, com caldo de cana, não existe aqui: diga **un chausson frit** e sonhe.',
        blocks: [
          block('Tons', 'Não varia.', [
            ['des couleurs **pastel**', 'cores pastel'],
          ]),
        ],
      },
    }),
    s('penché', 'adjective', {
      definition: "qui n'est pas droit",
      definitionPt: 'que não está reto',
      translationPt: 'inclinado', english: 'leaning', topics: ['descriptions'],
      antonym: ['droit', 'reto'],
      examples: [
        x('La maison est ____, mais fière.', 'penchée', 'A casa está inclinada, mas orgulhosa.'),
        x('Un mur ____ depuis le Moyen Âge.', 'penché', 'Uma parede inclinada desde a Idade Média.'),
        x('Des tableaux tous ____ à gauche.', 'penchés', 'Quadros todos inclinados para a esquerda.'),
      ],
      explanation: {
        lead: 'A de Pisa: **la tour penchée de Pise**. Concorrência desleal.',
        blocks: [
          block('Na Itália', 'A foto de sempre.', [
            ['la tour **penchée** de Pise', 'a torre inclinada de Pisa'],
          ]),
        ],
      },
    }),
    s('biscornu', 'adjective', {
      definition: 'de forme bizarre et irrégulière',
      definitionPt: 'de forma estranha e irregular',
      translationPt: 'torto, esquisito', english: 'oddly shaped', topics: ['descriptions'],
      examples: [
        x('Une pièce ____ où aucun lit ne rentre.', 'biscornue', 'Um cômodo torto onde não cabe nenhuma cama.'),
        x('Quelle idée ____ !', 'biscornue', 'Que ideia esquisita!'),
        x('Des rues ____ qui reviennent au même café.', 'biscornues', 'Ruas tortas que voltam ao mesmo café.'),
      ],
      explanation: {
        lead: '**Bis** + **cornu**: "com dois chifres". Vale para casa e para ideia.',
        blocks: [
          block('Chifres', 'O sem prefixo.', [
            ['un diable **cornu**', 'um diabo de chifres'],
          ]),
        ],
      },
    }),
    s('bancal', 'adjective', {
      definition: 'qui ne tient pas bien sur ses pieds',
      definitionPt: 'que não se firma bem nos pés',
      translationPt: 'bambo, manco', english: 'wobbly', topics: ['descriptions', 'home'],
      antonym: ['solide', 'firme'],
      examples: [
        x('La table est ____, mets un papier dessous.', 'bancale', 'A mesa está bamba, ponha um papel embaixo.'),
        x('Un projet un peu ____.', 'bancal', 'Um projeto meio bambo.'),
        x('Trois chaises ____ et un tabouret.', 'bancales', 'Três cadeiras bambas e um banquinho.'),
      ],
      explanation: {
        lead: 'Exceção: no plural masculino é **bancals**, e não "-aux".',
        blocks: [
          block('A solução', 'Universal.', [
            ['un papier plié sous le **pied**', 'um papel dobrado embaixo do pé'],
          ]),
        ],
      },
    }),
    s('coquet', 'adjective', {
      definition: 'qui aime être élégant ; aussi, joli et soigné',
      definitionPt: 'que gosta de estar elegante; também, bonito e cuidado',
      translationPt: 'vaidoso, charmoso', english: 'stylish, neat', topics: ['people', 'descriptions'],
      examples: [
        x("Une petite maison ____ près de l'eau.", 'coquette', 'Uma casinha charmosa perto da água.'),
        x('Mon grand-père est très ____.', 'coquet', 'O meu avô é muito vaidoso.'),
        x('La somme est ____, dit le plombier.', 'coquette', 'A quantia é boa, diz o encanador.'),
      ],
      explanation: {
        lead: '**Une coquette somme**: uma bela grana. E vem de **coq**, o galo vaidoso!',
        blocks: [
          block('O galo', 'De peito estufado.', [
            ['fier comme un **coq**', 'orgulhoso como um galo'],
          ]),
        ],
      },
    }),
    s('douillet', 'adjective', {
      definition: "doux et confortable ; aussi, qui a peur d'avoir mal",
      definitionPt: 'macio e confortável; também, que tem medo de sentir dor',
      translationPt: 'aconchegante, mole', english: 'cozy', topics: ['home', 'descriptions'],
      examples: [
        x('Un lit ____ sous les poutres.', 'douillet', 'Uma cama aconchegante debaixo das vigas.'),
        x('Quel nid ____ !', 'douillet', 'Que ninho aconchegante!'),
        x("Tu es ____ ! C'est juste une aiguille.", 'douillet', 'Você é mole! É só uma agulha.'),
      ],
      explanation: {
        lead: 'Casa **douillette** é elogio; pessoa **douillette** chora no dentista.',
        blocks: [
          block('No inverno', 'Onde ficar.', [
            ['rester bien au **chaud**', 'ficar bem quentinho'],
          ]),
        ],
      },
    }),
    s('spacieux', 'adjective', {
      definition: 'où il y a beaucoup de place',
      definitionPt: 'onde há muito espaço',
      translationPt: 'espaçoso', english: 'spacious', topics: ['home', 'descriptions'],
      antonym: ['étroit', 'estreito'],
      examples: [
        x("Un salon ____, disait l'annonce.", 'spacieux', 'Uma sala espaçosa, dizia o anúncio.', 'im'),
        x('La cuisine est ____ pour une souris.', 'spacieuse', 'A cozinha é espaçosa para um camundongo.'),
        x('Des chambres ____ sous le toit.', 'spacieuses', 'Quartos espaçosos debaixo do telhado.'),
      ],
      explanation: {
        lead: 'De **espace**. Feminino **spacieuse**. Em anúncio, desconfie.',
        blocks: [
          block('Verdade', 'O que o anúncio não diz.', [
            ["c'est tout **petit** !", 'é pequenininho!'],
          ]),
        ],
      },
    }),
    s('hospitalier', 'adjective', {
      definition: "qui reçoit bien les gens ; aussi, de l'hôpital",
      definitionPt: 'que recebe bem as pessoas; também, do hospital',
      translationPt: 'hospitaleiro, hospitalar', english: 'welcoming', topics: ['people', 'home'],
      examples: [
        x('Des voisins ____ : déjà trois gâteaux !', 'hospitaliers', 'Vizinhos hospitaleiros: já são três bolos!'),
        x('Une région ____ et gourmande.', 'hospitalière', 'Uma região hospitaleira e gulosa.'),
        x('Le personnel ____ travaille la nuit.', 'hospitalier', 'A equipe do hospital trabalha à noite.'),
      ],
      explanation: {
        lead: '**Hôte**, **hôtel**, **hôpital**: todos nasceram de receber alguém.',
        blocks: [
          block('A família', 'O chapéu esconde um "s".', [
            ["l'**hôtel** et l'**hôpital**", 'o hotel e o hospital'],
          ]),
        ],
      },
    }),
    s('hospitalité', 'noun', {
      definition: 'fait de bien recevoir les gens chez soi',
      definitionPt: 'ato de receber bem as pessoas em casa',
      translationPt: 'hospitalidade', english: 'hospitality', gender: 'f', topics: ['people', 'home'],
      examples: [
        x('Merci pour votre ____.', 'hospitalité', 'Obrigado pela sua hospitalidade.'),
        x("Ici, l'____ se mesure en saucisses.", 'hospitalité', 'Aqui, a hospitalidade se mede em salsichas.'),
        x("Leur ____ m'a fait grossir.", 'hospitalité', 'A hospitalidade deles me fez engordar.', 'pc'),
      ],
      explanation: {
        lead: "Atenção: **l'hôte** é quem recebe **e** quem é recebido!",
        blocks: [
          block('Dois em um', 'Quem é quem?', [
            ["l'**hôte** et son invité", 'o anfitrião e o convidado'],
          ]),
        ],
      },
    }),
    s('parquet', 'noun', {
      definition: 'sol en bois',
      definitionPt: 'chão de madeira',
      translationPt: 'piso de madeira, assoalho', english: 'hardwood floor', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ craque et trahit les voleurs.', 'parquet', 'O assoalho range e entrega os ladrões.'),
        x('Il cire le ____, puis il glisse.', 'parquet', 'Ele encera o assoalho, depois escorrega.'),
        x('Des ____ en chêne vieux de trois siècles.', 'parquets', 'Assoalhos de carvalho de três séculos.'),
      ],
      explanation: {
        lead: 'No tribunal, **le parquet** são os promotores!',
        blocks: [
          block('Na Justiça', 'Outra coisa.', [
            ['le **parquet** de Paris', 'a promotoria de Paris'],
          ]),
        ],
      },
    }),
    s('papier peint', 'noun', {
      definition: "papier décoré qu'on colle sur les murs",
      definitionPt: 'papel decorado que se cola nas paredes',
      translationPt: 'papel de parede', english: 'wallpaper', gender: 'm', topics: ['home'],
      examples: [
        x('Sous le ____, une porte secrète !', 'papier peint', 'Por trás do papel de parede, uma porta secreta!'),
        x('Ce ____ à canards, non !', 'papier peint', 'Este papel de parede de patos, não!'),
        x("Il pose des ____ à l'envers.", 'papiers peints', 'Ele coloca papéis de parede de cabeça para baixo.'),
      ],
      explanation: {
        lead: '"Papel pintado". No celular, é **le fond d\'écran**.',
        blocks: [
          block('No celular', 'O gato de sempre.', [
            ["un **fond** d'écran", 'um papel de parede (de tela)'],
          ]),
        ],
      },
    }),
    s('moquette', 'noun', {
      definition: 'tapis fixé sur tout le sol',
      definitionPt: 'tapete fixado em todo o chão',
      translationPt: 'carpete', english: 'carpet', gender: 'f', topics: ['home'],
      examples: [
        x('Une ____ orange, souvenir de 1974.', 'moquette', 'Um carpete laranja, lembrança de 1974.'),
        x('Le vin rouge aime la ____.', 'moquette', 'O vinho tinto adora o carpete.'),
        x('On a arraché trois ____ superposées.', 'moquettes', 'Arrancamos três carpetes sobrepostos.', 'pc'),
      ],
      explanation: {
        lead: 'Solto é **un tapis**; colado no chão todo, **la moquette**.',
        blocks: [
          block('O solto', 'Voa, nas histórias.', [
            ['un **tapis** volant', 'um tapete voador'],
          ]),
        ],
      },
    }),
    s('grincer', 'verb', {
      definition: 'faire un petit bruit désagréable',
      definitionPt: 'fazer um barulhinho desagradável',
      translationPt: 'ranger', english: 'to creak', topics: ['home', 'actions'],
      examples: [
        x('La porte ____ à minuit pile.', 'grince', 'A porta range à meia-noite em ponto.'),
        x("L'escalier a ____, tout le monde se tait.", 'grincé', 'A escada rangeu, todo mundo se cala.', 'pc'),
        x('Il aime entendre ____ les planches.', 'grincer', 'Ele gosta de ouvir ranger as tábuas.', 'inf'),
      ],
      explanation: {
        lead: '**Grincer des dents**: ranger os dentes. Um pouco de óleo resolve o primeiro.',
        blocks: [
          block('Dentes', 'Não é a porta.', [
            ['**grincer** des dents', 'ranger os dentes'],
          ]),
        ],
      },
    }),
    s('lambris', 'noun', {
      definition: 'planches de bois sur un mur',
      definitionPt: 'tábuas de madeira numa parede',
      translationPt: 'lambri', english: 'paneling', gender: 'm', topics: ['home'],
      examples: [
        x("Un ____ sombre jusqu'au plafond.", 'lambris', 'Um lambri escuro até o teto.'),
        x('Derrière le ____, une cachette vide.', 'lambris', 'Atrás do lambri, um esconderijo vazio.'),
        x('Ces ____ ont tout entendu.', 'lambris', 'Estes lambris ouviram tudo.', 'pc'),
      ],
      explanation: {
        lead: 'Termina em "s" já no singular, e ele é mudo: "lã-bri".',
        blocks: [
          block('Chique', 'Do hino da Córsega ao salão.', [
            ['un salon à **lambris** dorés', 'um salão de lambris dourados'],
          ]),
        ],
      },
    }),
    s('décennie', 'noun', {
      definition: 'période de dix ans',
      definitionPt: 'período de dez anos',
      translationPt: 'década', english: 'decade', gender: 'f', topics: ['time'],
      examples: [
        x('Une ____ de travaux, et deux murs droits.', 'décennie', 'Uma década de obras, e duas paredes retas.'),
        x('La mode de cette ____ pique les yeux.', 'décennie', 'A moda desta década dói nos olhos.'),
        x('Il change de cuisine à chaque ____.', 'décennie', 'Ele troca de cozinha a cada década.'),
      ],
      explanation: {
        lead: 'Falso amigo famoso: **une décade** são dez **dias**!',
        blocks: [
          block('Dez dias', 'Quase ninguém usa.', [
            ['une **décade**', 'um período de dez dias'],
          ]),
        ],
      },
    }),
    s('cloison', 'noun', {
      definition: 'mur fin entre deux pièces',
      definitionPt: 'parede fina entre dois cômodos',
      translationPt: 'divisória', english: 'partition wall', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ est si fine que je connais ses rêves.', 'cloison', 'A divisória é tão fina que conheço os sonhos dele.'),
        x('On abat cette ____ demain.', 'cloison', 'Vamos derrubar esta divisória amanhã.'),
        x('Des ____ en papier, ou presque.', 'cloisons', 'Divisórias de papel, ou quase.'),
      ],
      explanation: {
        lead: 'Parede de fora ou grossa: **un mur**. Fina, por dentro: **une cloison**.',
        blocks: [
          block('No nariz', 'Também há uma!', [
            ['la **cloison** nasale', 'o septo nasal'],
          ]),
        ],
      },
    }),
    s('plombier', 'noun', {
      definition: 'personne qui répare les tuyaux',
      definitionPt: 'pessoa que conserta os canos',
      translationPt: 'encanador', english: 'plumber', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Le ____ vient mardi. Quel mardi ?', 'plombier', 'O encanador vem na terça. Que terça?'),
        x('La ____ a trouvé un poisson dans le tuyau.', 'plombière', 'A encanadora achou um peixe no cano.', 'pc'),
        x('Deux ____, trois avis.', 'plombiers', 'Dois encanadores, três opiniões.'),
      ],
      explanation: {
        lead: 'De **plomb**, chumbo: os canos eram de chumbo. O mais famoso é italiano e pula.',
        blocks: [
          block('Aquele de bigode', 'Vermelho e azul.', [
            ['Mario, le **plombier**', 'Mario, o encanador'],
          ]),
        ],
      },
    }),
    s('électricien', 'noun', {
      definition: 'personne qui répare les installations électriques',
      definitionPt: 'pessoa que conserta as instalações elétricas',
      translationPt: 'eletricista', english: 'electrician', gender: 'm', topics: ['work', 'home'],
      examples: [
        x("L'____ a coupé le courant de la rue.", 'électricien', 'O eletricista cortou a luz da rua.', 'pc'),
        x("Une ____ danse sur l'échelle.", 'électricienne', 'Uma eletricista dança na escada.'),
        x('Les ____ portent des gants épais.', 'électriciens', 'Os eletricistas usam luvas grossas.'),
      ],
      explanation: {
        lead: 'Queda de luz: **une panne de courant**. Disjuntor: **le disjoncteur**, que também "pira".',
        blocks: [
          block('Pirou', 'Gíria elétrica.', [
            ['il a **disjoncté** !', 'ele pirou!'],
          ]),
        ],
      },
    }),
    s('robinet', 'noun', {
      definition: "objet qu'on tourne pour faire couler l'eau",
      definitionPt: 'objeto que se gira para a água sair',
      translationPt: 'torneira', english: 'faucet', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ goutte depuis le mariage.', 'robinet', 'A torneira pinga desde o casamento.'),
        x('Ferme le ____ quand tu te brosses les dents.', 'robinet', 'Feche a torneira quando escovar os dentes.', 'i'),
        x("L'eau du ____ est bonne ici.", 'robinet', 'A água da torneira é boa aqui.'),
      ],
      explanation: {
        lead: "No restaurante, peça **une carafe d'eau**: é da torneira e de graça.",
        blocks: [
          block('De graça', 'Peça sem vergonha.', [
            ["une **carafe** d'eau, s'il vous plaît", 'uma jarra de água da torneira, por favor'],
          ]),
        ],
      },
    }),
    s('évier', 'noun', {
      definition: "bac de cuisine où l'on lave les assiettes",
      definitionPt: 'cuba da cozinha onde se lavam os pratos',
      translationPt: 'pia (de cozinha)', english: 'kitchen sink', gender: 'm', topics: ['home'],
      examples: [
        x("L'____ est bouché par la choucroute.", 'évier', 'A pia está entupida de chucrute.'),
        x("Un tigre boit dans l'____ ! Ah, c'est ton chat.", 'évier', 'Um tigre está bebendo na pia! Ah, é o seu gato.'),
        x('Les ____ en pierre pèsent cent kilos.', 'éviers', 'As pias de pedra pesam cem quilos.'),
      ],
      explanation: {
        lead: "Cozinha: **l'évier**. Banheiro: **le lavabo**. Não troque, eles reparam.",
        blocks: [
          block('No banheiro', 'A outra pia.', [
            ['se laver les mains au **lavabo**', 'lavar as mãos na pia do banheiro'],
          ]),
        ],
      },
    }),
    s('baignoire', 'noun', {
      definition: "grand bac où l'on se lave allongé",
      definitionPt: 'bacia grande onde a gente se lava deitado',
      translationPt: 'banheira', english: 'bathtub', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ ne passe pas par la porte.', 'baignoire', 'A banheira não passa pela porta.'),
        x('Il lit des romans dans la ____.', 'baignoire', 'Ele lê romances na banheira.'),
        x('Des ____ à pieds de lion.', 'baignoires', 'Banheiras com pés de leão.'),
      ],
      explanation: {
        lead: 'No teatro, **une baignoire** é um camarote no nível da plateia!',
        blocks: [
          block('Uma ou outra', 'No hotel.', [
            ['douche ou **baignoire** ?', 'chuveiro ou banheira?'],
          ]),
        ],
      },
    }),
    s('miroiter', 'verb', {
      definition: 'briller avec des reflets',
      definitionPt: 'brilhar com reflexos',
      translationPt: 'cintilar, espelhar', english: 'to shimmer', topics: ['nature', 'descriptions'],
      examples: [
        x("L'eau ____ entre deux maisons bleues.", 'miroite', 'A água cintila entre duas casas azuis.'),
        x('Le canal ____ sous la lune.', 'miroitait', 'O canal cintilava sob a lua.', 'im'),
        x('Il a fait ____ un rabais au client.', 'miroiter', 'Ele acenou ao cliente com um desconto.', 'inf'),
      ],
      explanation: {
        lead: 'De **miroir**, espelho. **Faire miroiter**: prometer para seduzir.',
        blocks: [
          block('Espelho', 'Diga, diga...', [
            ['**miroir**, mon beau **miroir**', 'espelho, espelho meu'],
          ]),
        ],
      },
    }),
    s('placard', 'noun', {
      definition: 'meuble ou espace fermé pour ranger',
      definitionPt: 'móvel ou espaço fechado para guardar',
      translationPt: 'armário embutido', english: 'cupboard', gender: 'm', topics: ['home'],
      examples: [
        x("Le ____ sous l'escalier est ma chambre.", 'placard', 'O armário debaixo da escada é o meu quarto.'),
        x('Il y a du chocolat au fond du ____.', 'placard', 'Há chocolate no fundo do armário.'),
        x('Trois ____ et aucune place pour ta guitare.', 'placards', 'Três armários e nenhum lugar para o seu violão.'),
      ],
      explanation: {
        lead: 'Funcionário **mis au placard**: encostado, sem função.',
        blocks: [
          block('No escritório', 'Triste.', [
            ['être mis au **placard**', 'ser encostado (no trabalho)'],
          ]),
        ],
      },
    }),
    s('chantier', 'noun', {
      definition: "lieu où l'on construit ; aussi, grand désordre",
      definitionPt: 'lugar onde se constrói; também, grande bagunça',
      translationPt: 'canteiro de obras', english: 'construction site', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Le ____ commence à sept heures, hélas.', 'chantier', 'A obra começa às sete, infelizmente.'),
        x('Quel ____, ta chambre !', 'chantier', 'Que bagunça, o seu quarto!'),
        x('Port du casque obligatoire sur les ____.', 'chantiers', 'Capacete obrigatório nos canteiros de obras.'),
      ],
      explanation: {
        lead: 'Criança bagunceira ouve isso todo dia: **quel chantier !**',
        blocks: [
          block('De barcos', 'O estaleiro.', [
            ['un **chantier** naval', 'um estaleiro'],
          ]),
        ],
      },
    }),
    s('aménagement', 'noun', {
      definition: "façon d'organiser l'intérieur d'un lieu",
      definitionPt: 'jeito de organizar o interior de um lugar',
      translationPt: 'arranjo, disposição', english: 'layout', gender: 'm', topics: ['home'],
      examples: [
        x("L'____ du grenier a pris un an.", 'aménagement', 'A arrumação do sótão levou um ano.', 'pc'),
        x('Un ____ malin : le lit dans le mur.', 'aménagement', 'Uma disposição esperta: a cama dentro da parede.'),
        x('Des ____ pour les vélos, enfin !', 'aménagements', 'Melhorias para as bicicletas, finalmente!'),
      ],
      explanation: {
        lead: '**Emménager** entrar na casa nova; **déménager**, sair; **aménager**, arrumar por dentro.',
        blocks: [
          block('Os três', 'Mudança completa.', [
            ['**emménager**, aménager, déménager', 'mudar-se para, arrumar, mudar-se de'],
          ]),
        ],
      },
    }),
    s('mitoyen', 'adjective', {
      definition: 'qui appartient à deux maisons voisines',
      definitionPt: 'que pertence a duas casas vizinhas',
      translationPt: 'parede-meia, geminado', english: 'shared', topics: ['home'],
      examples: [
        x('Un mur ____, et ses ronflements.', 'mitoyen', 'Uma parede-meia, e os roncos dele.'),
        x('Deux maisons ____ qui se tiennent chaud.', 'mitoyennes', 'Duas casas geminadas que se aquecem.'),
        x('Des jardins ____ et un seul pommier.', 'mitoyens', 'Jardins colados e uma só macieira.'),
      ],
      explanation: {
        lead: 'Quem paga o conserto do muro **mitoyen**? Os dois. Quem discute? Os dois.',
        blocks: [
          block('Rima fácil', 'Mesma terminação.', [
            ['un cito**yen**, une cito**yenne**', 'um cidadão, uma cidadã'],
          ]),
        ],
      },
    }),
    s('vétuste', 'adjective', {
      definition: 'vieux et en mauvais état',
      definitionPt: 'velho e em mau estado',
      translationPt: 'velho, decrépito', english: 'dilapidated', topics: ['descriptions', 'home'],
      examples: [
        x('Une installation ____ : ne touchez à rien.', 'vétuste', 'Uma instalação decrépita: não toque em nada.'),
        x("L'ascenseur ____ parle quand il monte.", 'vétuste', 'O elevador decrépito fala quando sobe.'),
        x('Des tuyaux ____ chantent la nuit.', 'vétustes', 'Canos decrépitos cantam à noite.'),
      ],
      explanation: {
        lead: 'Só para coisas, nunca para a sua tia.',
        blocks: [
          block('Para a sua tia', 'Muito melhor.', [
            ['une dame **âgée**', 'uma senhora de idade'],
          ]),
        ],
      },
    }),
    s('ravalement', 'noun', {
      definition: "nettoyage et réparation d'une façade",
      definitionPt: 'limpeza e conserto de uma fachada',
      translationPt: 'reforma da fachada', english: 'facelift', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ cache la rue depuis mars.', 'ravalement', 'A reforma da fachada esconde a rua desde março.'),
        x('Un ____ tous les dix ans, dit la loi.', 'ravalement', 'Uma reforma de fachada a cada dez anos, diz a lei.'),
        x('Après le ____, la maison a rajeuni.', 'ravalement', 'Depois da reforma da fachada, a casa rejuvenesceu.', 'pc'),
      ],
      explanation: {
        lead: 'Brincadeira: maquiagem caprichada é **un ravalement de façade**!',
        blocks: [
          block('No espelho', 'Entre amigas.', [
            ['je fais mon **ravalement** de façade', 'estou fazendo a minha "reforma" (maquiagem)'],
          ]),
        ],
      },
    }),
    s('déménageur', 'noun', {
      definition: "personne qui transporte les meubles d'une maison à l'autre",
      definitionPt: 'pessoa que transporta os móveis de uma casa para outra',
      translationPt: 'carregador de mudança', english: 'mover', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Le ____ porte le frigo comme un bébé.', 'déménageur', 'O carregador leva a geladeira como um bebê.'),
        x("Trois ____ regardent l'escalier et soupirent.", 'déménageurs', 'Três carregadores olham a escada e suspiram.'),
        x('Une ____ a tout fait entrer.', 'déménageuse', 'Uma carregadora fez entrar tudo.', 'pc'),
      ],
      explanation: {
        lead: 'Ombros **de déménageur**: largos. Nestas ruas, usam a janela.',
        blocks: [
          block('O peso', 'O que dizem do piano.', [
            ["c'est **lourd** !", 'é pesado!'],
          ]),
        ],
      },
    }),
    s('toilette', 'noun', {
      definition: "fait de se laver et de s'habiller",
      definitionPt: 'ato de se lavar e se vestir',
      translationPt: 'higiene, toalete', english: 'washing up', gender: 'f', topics: ['home', 'health'],
      examples: [
        x('Le chat fait sa ____ sur ton lit.', 'toilette', 'O gato faz a higiene dele na sua cama.'),
        x('Sa ____ dure une heure.', 'toilette', 'A toalete dele dura uma hora.'),
        x("Une ____ rapide à l'eau froide.", 'toilette', 'Uma higiene rápida com água fria.'),
      ],
      explanation: {
        lead: 'Singular: lavar-se. Plural, **les toilettes**: o banheiro!',
        blocks: [
          block('No plural', 'A pergunta vital.', [
            ['où sont les **toilettes** ?', 'onde é o banheiro?'],
          ]),
        ],
      },
    }),
    s('installer', 'verb', {
      definition: 'mettre en place pour utiliser',
      definitionPt: 'pôr no lugar para usar',
      translationPt: 'instalar', english: 'to install', topics: ['actions', 'home'],
      examples: [
        x('Il ____ la lampe au-dessus du vide.', 'installe', 'Ele instala a lâmpada em cima do vazio.'),
        x('On a ____ mamie près du feu.', 'installé', 'Acomodamos a vovó perto do fogo.', 'pc'),
        x('Il faut ____ la mise à jour, encore.', 'installer', 'É preciso instalar a atualização, de novo.', 'inf'),
      ],
      explanation: {
        lead: "Com **s'**, é acomodar-se: **installez-vous !**",
        blocks: [
          block('Ao chegar', 'Seja bem-vindo.', [
            ['**installez**-vous !', 'fique à vontade, acomode-se!'],
          ]),
        ],
      },
    }),
    s('tuyau', 'noun', {
      definition: "tube où passe l'eau ; aussi, bon conseil secret",
      definitionPt: 'tubo por onde passa a água; também, bom conselho secreto',
      translationPt: 'cano, dica', english: 'pipe, tip', gender: 'm', topics: ['home', 'communication'],
      examples: [
        x('Le ____ a explosé pendant le dessert.', 'tuyau', 'O cano estourou durante a sobremesa.', 'pc'),
        x("J'ai un bon ____ pour le parking.", 'tuyau', 'Tenho uma boa dica para estacionar.'),
        x('Les ____ font glouglou.', 'tuyaux', 'Os canos fazem gluglu.'),
      ],
      explanation: {
        lead: 'Plural em "-x". A dica é um cano secreto que traz informação.',
        blocks: [
          block('No jardim', 'O comprido.', [
            ["un **tuyau** d'arrosage", 'uma mangueira'],
          ]),
        ],
      },
    }),
    s('déménagement', 'noun', {
      definition: 'fait de changer de maison avec ses meubles',
      definitionPt: 'ato de mudar de casa com os móveis',
      translationPt: 'mudança', english: 'move', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ a fatigué même le chat.', 'déménagement', 'A mudança cansou até o gato.', 'pc'),
        x("Trois ____, c'est comme un incendie.", 'déménagements', 'Três mudanças valem um incêndio.'),
        x("Pour le ____, j'ai promis des pizzas.", 'déménagement', 'Para a mudança, prometi pizzas.', 'pc'),
      ],
      explanation: {
        lead: 'Mudança de ideia ou de tempo é **un changement**; de casa, **un déménagement**.',
        blocks: [
          block('De ideia', 'Sem caixas.', [
            ['un **changement** de programme', 'uma mudança de planos'],
          ]),
        ],
      },
    }),
    s('confort', 'noun', {
      definition: 'ce qui rend la vie agréable chez soi',
      definitionPt: 'o que torna a vida agradável em casa',
      translationPt: 'conforto', english: 'comfort', gender: 'm', topics: ['home'],
      examples: [
        x('Tout le ____ moderne : une prise.', 'confort', 'Todo o conforto moderno: uma tomada.'),
        x('Je tiens à mon petit ____.', 'confort', 'Prezo o meu confortozinho.'),
        x('Les ____ du château ? Aucun chauffage.', 'conforts', 'Os confortos do castelo? Nenhum aquecimento.'),
      ],
      explanation: {
        lead: 'Com "n": **confort**. O inglês trocou por "m". O adjetivo é **confortable**.',
        blocks: [
          block('Fora dela', 'Para aprender francês.', [
            ['sortir de sa zone de **confort**', 'sair da zona de conforto'],
          ]),
        ],
      },
    }),
    s('remonter', 'verb', {
      definition: 'monter de nouveau ; aussi, assembler de nouveau',
      definitionPt: 'subir de novo; também, montar de novo',
      translationPt: 'subir de novo, remontar', english: 'to go back up', topics: ['actions', 'transport'],
      examples: [
        x("Il ____ l'armoire sans la notice.", 'remonte', 'Ele remonta o guarda-roupa sem o manual.'),
        x("L'eau est ____ dans la cave.", 'remontée', 'A água subiu de novo no porão.', 'pc'),
        x('Un thé pour me ____ le moral.', 'remonter', 'Um chá para levantar o meu ânimo.', 'inf'),
      ],
      explanation: {
        lead: 'Café forte ou abraço: **un remontant**, coisa que levanta.',
        blocks: [
          block('O ânimo', 'Frase de amigo.', [
            ['ça **remonte** le moral', 'isso levanta o astral'],
          ]),
        ],
      },
    }),
    s('couche', 'noun', {
      definition: 'épaisseur de peinture ou de neige ; aussi, culotte de bébé',
      definitionPt: 'espessura de tinta ou de neve; também, calcinha de bebê',
      translationPt: 'camada, demão, fralda', english: 'layer, diaper', gender: 'f', topics: ['home', 'family'],
      examples: [
        x("Encore une ____ de jaune, et c'est fini.", 'couche', 'Mais uma demão de amarelo, e acabou.'),
        x('Le bébé mange, tu changes la ____.', 'couche', 'O bebê come, você troca a fralda.'),
        x('Cinq ____ de vêtements, je roule.', 'couches', 'Cinco camadas de roupa, estou rolando.'),
      ],
      explanation: {
        lead: 'Tinta, neve, bolo, bebê: tudo leva **couches**.',
        blocks: [
          block('Exagerar', 'Como quem pinta demais.', [
            ['en remettre une **couche**', 'bater na mesma tecla'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Pendre la crémaillère', {
      definition: 'faire une fête pour sa nouvelle maison',
      definitionPt: 'Caixas no canto, pizza no chão, todos os amigos.',
      translationPt: 'fazer um open house', english: 'To have a housewarming party', topics: ['home', 'people'],
      example: { text: 'Samedi, tu vas pendre la ____ ?', answer: 'crémaillère', wrong: ['crémaillères', 'crémière', 'cuillère'], pt: 'No sábado, você vai fazer um open house?' },
      explanation: {
        lead: '**La crémaillère** era o gancho da panela na lareira: pendurado, a casa estava pronta.',
        blocks: [
          block('O gancho', 'A mesma ideia.', [
            ['**pendre** un manteau', 'pendurar um casaco'],
          ]),
        ],
      },
    }),
    p('Se sentir chez soi', {
      definition: 'être bien, comme dans sa maison',
      definitionPt: 'Tirou os sapatos, abriu a geladeira, ligou a TV.',
      translationPt: 'sentir-se em casa', english: 'To feel at home', topics: ['home'],
      example: { text: 'Avec ces voisins, on peut vite se ____ chez soi.', answer: 'sentir', wrong: ['sens', 'senti', 'servir'], pt: 'Com estes vizinhos, a gente logo pode se sentir em casa.' },
      explanation: {
        lead: '**Chez soi** é geral; o seu é **chez moi**.',
        blocks: [
          block('De quem?', 'Muda com a pessoa.', [
            ['**chez** toi, **chez** nous', 'na sua casa, na nossa casa'],
          ]),
        ],
      },
    }),
    p('Mettre des bâtons dans les roues', {
      definition: "empêcher quelqu'un d'avancer dans ses projets",
      definitionPt: 'O vizinho denunciou a cor da janela à prefeitura.',
      translationPt: 'criar obstáculos', english: "To put a spoke in someone's wheel", topics: ['actions'],
      example: { text: 'La mairie adore nous mettre des ____ dans les roues.', answer: 'bâtons', wrong: ['bâton', 'ballons', 'bateaux'], pt: 'A prefeitura adora criar obstáculos para a gente.' },
      explanation: {
        lead: 'Um bastão nos raios, e a bicicleta voa sem você.',
        blocks: [
          block('Bastão', 'Na padaria também.', [
            ['une **baguette** magique', 'uma varinha mágica'],
          ]),
        ],
      },
    }),
    p('Les murs ne sont pas en papier', {
      definition: 'la maison est solide, même vieille',
      definitionPt: 'Tempestade lá fora, e dentro, só o relógio.',
      translationPt: 'a casa é forte', english: 'Built to last', topics: ['home'],
      example: { text: 'Quatre siècles ! Ici, les murs ne sont pas en ____.', answer: 'papier', wrong: ['papiers', 'panier', 'palier'], pt: 'Quatro séculos! Aqui, a casa é forte.' },
      explanation: {
        lead: 'O contrário se diz do seu prédio novo: ouve-se o vizinho espirrar.',
        blocks: [
          block('Prédio novo', 'A queixa clássica.', [
            ['on entend **tout** !', 'dá para ouvir tudo!'],
          ]),
        ],
      },
    }),
    p('Sauver les meubles', {
      definition: "garder l'essentiel quand tout va mal",
      definitionPt: 'A viagem deu errado, mas ainda temos o jantar.',
      translationPt: 'salvar o que der', english: 'To salvage what one can', topics: ['actions'],
      example: { text: 'Le toit est perdu, essayons de sauver les ____.', answer: 'meubles', wrong: ['meuble', 'moules', 'peuples'], pt: 'O telhado está perdido, vamos tentar salvar o que der.' },
      explanation: {
        lead: 'Na casa em chamas, saem os móveis. No jogo perdido, o empate.',
        blocks: [
          block('Mobiliado', 'No anúncio.', [
            ['un studio **meublé**', 'uma quitinete mobiliada'],
          ]),
        ],
      },
    }),
    p('Faire comme les oiseaux', {
      definition: 'vivre léger, sans maison fixe',
      definitionPt: 'Uma mochila, uma escova de dentes e nenhuma conta de luz.',
      translationPt: 'viver sem raízes', english: 'To live as free as a bird', topics: ['home'],
      example: { text: 'Moi, sans maison, je préfère faire comme les ____.', answer: 'oiseaux', wrong: ['oiseau', 'roseaux', 'ciseaux'], pt: 'Eu, sem casa, prefiro viver como os pássaros.' },
      explanation: {
        lead: 'Uma palavra e quatro vogais que não soam como se escrevem: "ua-zô".',
        blocks: [
          block('Todas as vogais', '**Oiseau** tem cinco!', [
            ['un **oiseau** rare', 'uma pessoa rara'],
          ]),
        ],
      },
    }),
    p('Mettre la charrue avant les bœufs', {
      definition: 'faire les choses dans le mauvais ordre',
      definitionPt: 'Comprou as cortinas antes de comprar a casa.',
      translationPt: 'pôr o carro na frente dos bois', english: 'To put the cart before the horse', topics: ['actions'],
      example: { text: "Peindre avant de réparer ? C'est mettre la ____ avant les bœufs.", answer: 'charrue', wrong: ['charrues', 'charnière', 'chatte'], pt: 'Pintar antes de consertar? Isso é pôr o carro na frente dos bois.' },
      explanation: {
        lead: 'No plural, **bœufs** soa "bö": o "f" some!',
        blocks: [
          block('Boi e bois', 'O "f" que foge.', [
            ['un **bœuf**, des **bœufs**', 'um boi, bois'],
          ]),
        ],
      },
    }),
    p('Il y a du boulot', {
      definition: 'il reste beaucoup de travail',
      definitionPt: 'Sem telhado, sem água, e uma árvore na sala.',
      translationPt: 'tem muito trabalho pela frente', english: "There's a lot to do", topics: ['work'],
      example: { text: 'Pas de toit, pas de sol... Il y a du ____ !', answer: 'boulot', wrong: ['boulots', 'bouleau', 'bureau'], pt: 'Sem telhado, sem chão... Tem muito trabalho pela frente!' },
      explanation: {
        lead: '**Le boulot** é o trabalho, na fala. O dia do parisiense: **métro, boulot, dodo**.',
        blocks: [
          block('A rotina', 'Três palavras, um suspiro.', [
            ['métro, **boulot**, dodo', 'metrô, trabalho, cama'],
          ]),
        ],
      },
    }),
    p('Passer un coup de balai', {
      definition: 'nettoyer vite le sol ; aussi, renvoyer des gens',
      definitionPt: 'A visita chega em cinco minutos.',
      translationPt: 'dar uma varrida', english: 'To give a quick sweep', topics: ['home'],
      example: { text: 'Avant la fête, il faut passer un coup de ____.', answer: 'balai', wrong: ['balais', 'palais', 'ballet'], pt: 'Antes da festa, é preciso dar uma varrida.' },
      explanation: {
        lead: '**Un coup de** serve para tudo: telefone, mão, cabeça, vassoura.',
        blocks: [
          block('Coup de...', 'Escolha o seu.', [
            ['un **coup** de fil', 'um telefonema'],
          ]),
        ],
      },
    }),
    p('Être à deux pas', {
      definition: 'être tout près',
      definitionPt: '"Fica longe?" Ela aponta a janela da frente.',
      translationPt: 'ficar pertinho', english: "To be a stone's throw away", topics: ['places'],
      example: { text: 'La boulangerie doit être à deux ____.', answer: 'pas', wrong: ['pots', 'bras', 'cas'], pt: 'A padaria deve ficar pertinho.' },
      explanation: {
        lead: 'Dois passos franceses às vezes são vinte minutos. Pergunte de novo.',
        blocks: [
          block('Passo a passo', 'Sem pressa.', [
            ['**pas** à **pas**', 'passo a passo'],
          ]),
        ],
      },
    }),
    p('Avoir les reins solides', {
      definition: "avoir assez d'argent ou de force pour tenir",
      definitionPt: 'Orçamento triplicado, e ele nem piscou.',
      translationPt: 'ter bala na agulha', english: 'To have deep pockets', topics: ['money'],
      example: { text: 'Pour rénover ça, il faut avoir les ____ solides.', answer: 'reins', wrong: ['rein', 'trains', 'reines'], pt: 'Para reformar isso, é preciso ter bala na agulha.' },
      explanation: {
        lead: '**Les reins** são os rins, onde fica a força, dizem.',
        blocks: [
          block('No corpo', 'A dor de quem carrega sofá.', [
            ["j'ai mal aux **reins**", 'estou com dor na lombar'],
          ]),
        ],
      },
    }),
    p('Tenir debout', {
      definition: 'rester droit ; aussi, être logique',
      definitionPt: 'A parede inclina, o telhado escorrega, e a casa continua ali.',
      translationPt: 'parar em pé', english: 'To hold up', topics: ['descriptions'],
      example: { text: 'Comment cette maison fait-elle pour tenir ____ ?', answer: 'debout', wrong: ['début', 'bout', 'dessous'], pt: 'Como esta casa faz para parar em pé?' },
      explanation: {
        lead: 'Desculpa ou casa: se não para em pé, caia fora.',
        blocks: [
          block('Dormindo em pé', 'O sono de quem faz mudança.', [
            ['dormir **debout**', 'dormir em pé'],
          ]),
        ],
      },
    }),
    p('Refaire le monde', {
      definition: 'parler longtemps de la vie et des grandes idées',
      definitionPt: 'São três da manhã, a garrafa acabou, e eles já mudaram a política.',
      translationPt: 'conversar sobre a vida a noite toda', english: 'To put the world to rights', topics: ['communication', 'people'],
      example: { text: 'Assis sur les cartons, on va refaire le ____.', answer: 'monde', wrong: ['mondes', 'montre', 'mode'], pt: 'Sentados nas caixas, a gente vai conversar sobre a vida a noite toda.' },
      explanation: {
        lead: 'Refazer o mundo em volta de uma mesa: esporte nacional francês.',
        blocks: [
          block('O mundo inteiro', 'Ou só todo mundo.', [
            ['tout le **monde** est là', 'está todo mundo aqui'],
          ]),
        ],
      },
    }),
    p('Faire des étincelles', {
      definition: 'avoir un succès brillant ; aussi, provoquer une dispute',
      definitionPt: 'O novo encanador e a eletricista trabalhando juntos.',
      translationPt: 'brilhar, soltar faísca', english: 'To make sparks fly', topics: ['feelings'],
      example: { text: 'Mets-les dans la même cuisine : ça va faire des ____ !', answer: 'étincelles', wrong: ['étincelle', 'étiquettes', 'ficelles'], pt: 'Ponha os dois na mesma cozinha: vai sair faísca!' },
      explanation: {
        lead: 'Faísca de sucesso ou de briga. Às vezes, dos dois.',
        blocks: [
          block('Uma só', 'Basta.', [
            ['une **étincelle** suffit', 'uma faísca basta'],
          ]),
        ],
      },
    }),
    p("Tirer d'affaire", {
      definition: "aider quelqu'un à sortir d'un problème",
      definitionPt: 'O cano estourou, e o vizinho apareceu de alicate na mão.',
      translationPt: 'tirar do sufoco', english: 'To get someone out of trouble', topics: ['actions', 'people'],
      example: { text: "Seul le plombier peut nous tirer d'____.", answer: 'affaire', wrong: ['affaires', 'faire', 'affiche'], pt: 'Só o encanador pode nos tirar do sufoco.' },
      explanation: {
        lead: "Doente que melhora também está **tiré d'affaire**.",
        blocks: [
          block('No hospital', 'A boa notícia.', [
            ["elle est tirée d'**affaire**", 'ela está fora de perigo'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('colmar-demenagement', "Le canapé dans l'escalier", {
      cefr: 'B2',
      summaryPt: 'Uma mudança em Colmar: a escada é estreita e o vizinho tem opinião',
      topics: ['home', 'people'],
      dialogue: {
        scene: 'Une fille porte un canapé toute seule. Tu as deux bras et du cœur.',
        scenePt: 'Uma moça carrega um sofá sozinha. Você tem dois braços e bom coração.',
        partner: { name: 'Lina, nouvelle voisine', icon: '🛋️' },
        turns: [
          { speaker: 'them', text: 'Attention devant ! Je ne vois rien !', pt: 'Cuidado aí na frente! Não estou vendo nada!' },
          { speaker: 'you', text: "Attends, je prends l'autre côté !", pt: 'Espere, eu pego do outro lado!', wrong: ["Attends, je prend l'autre côté !", "Attends, je prends l'autre côte !", "Attendre, je prends l'autre côté !"] },
          { speaker: 'them', text: 'Merci ! Quatrième étage, sans ascenseur.', pt: 'Obrigada! Quarto andar, sem elevador.' },
          { speaker: 'you', text: "Quatrième ?! Trois ____ regardent l'escalier et soupirent.", answer: 'déménageurs', wrong: ['déménageur', 'défenseurs', 'déménagements'], pt: 'Quarto?! Três carregadores olham a escada e suspiram.' },
          { speaker: 'them', text: "Moi aussi, je soupire depuis ce matin. À gauche. Non, l'autre gauche !", pt: 'Eu também, estou suspirando desde cedo. À esquerda. Não, a outra esquerda!' },
          { speaker: 'you', text: "La maison est ____, mais fière. Et l'escalier aussi !", answer: 'penchée', wrong: ['penché', 'penchés', 'pêche'], pt: 'A casa está inclinada, mas orgulhosa. E a escada também!' },
          { speaker: 'them', text: "C'est le charme de Colmar. Attention à ta tête...", pt: 'É o charme de Colmar. Cuidado com a cabeça...' },
          { speaker: 'you', text: 'Aïe ! Les ____ ont quatre cents ans.', answer: 'poutres', wrong: ['poutre', 'poudres', 'portes'], pt: 'Ai! As vigas têm quatrocentos anos.' },
          { speaker: 'them', text: 'Elles ont déjà frappé Napoléon, il paraît.', pt: 'Já bateram em Napoleão, parece.' },
          { speaker: 'you', text: 'Ton canapé est coincé. On fait quoi ?', pt: 'O seu sofá está preso. O que a gente faz?', wrong: ['Ton canapé est coincer. On fait quoi ?', 'Ta canapé est coincé. On fait quoi ?', 'Ton canapé est coincé. On faire quoi ?'] },
          { speaker: 'them', text: "Le voisin crie qu'il faut passer par la fenêtre.", pt: 'O vizinho está gritando que tem de passar pela janela.' },
          { speaker: 'you', text: 'Il aide, ou il regarde ?', pt: 'Ele ajuda ou só olha?', wrong: ['Il aide, ou il regardes ?', 'Il aide, où il regarde ?', 'Il aides, ou il regarde ?'] },
          { speaker: 'them', text: 'Il regarde. Il mange une saucisse.', pt: 'Ele olha. Está comendo uma salsicha.' },
          { speaker: 'you', text: "Monsieur ! Je tiens à mon petit ____. Venez l'essayer !", answer: 'confort', wrong: ['conforts', 'concert', 'conflit'], pt: 'Senhor! Prezo o meu confortozinho. Venha experimentá-lo!' },
          { speaker: 'them', text: 'Il descend ! Un, deux, trois... Ça passe !', pt: 'Ele está descendo! Um, dois, três... Passou!' },
          { speaker: 'you', text: "Seul le plombier peut nous tirer d'____.", answer: 'affaire', wrong: ['affaires', 'faire', 'affiche'], pt: 'Só o encanador pode nos tirar do sufoco.' },
          { speaker: 'them', text: "Le plombier ? Non, il est pâtissier. C'est encore mieux !", pt: 'O encanador? Não, ele é confeiteiro. Melhor ainda!' },
          { speaker: 'you', text: 'Samedi, tu vas pendre la ____ ?', answer: 'crémaillère', wrong: ['crémaillères', 'crémière', 'cuillère'], pt: 'No sábado, você vai fazer um open house?' },
          { speaker: 'them', text: 'Une crémaillère, oui ! Avec le canapé au milieu.', pt: 'Um open house, sim! Com o sofá no meio.' },
          { speaker: 'you', text: "Il y a un four à pain dans le ____. Je m'occupe du pain.", answer: 'voisinage', wrong: ['voisinages', 'voisin', 'voyage'], pt: 'Há um forno de pão na vizinhança. Eu cuido do pão.' },
          { speaker: 'them', text: "Et d'une chaise ! La mienne est bancale. À samedi !", pt: 'E de uma cadeira! A minha está bamba. Até sábado!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Monsieur Schmitt déteste les maisons neuves et droites. Toi, tu trouves qu'elles ont aussi leurs avantages.",
      scenePt: 'Monsieur Schmitt detesta casas novas e retas. Você acha que elas também têm as suas vantagens.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Regardez ce mur : trois degrés de travers. Une merveille !', pt: 'Olhe esta parede: três graus fora do prumo. Uma maravilha!' },
        { speaker: 'you', text: "Une pièce ____ où aucun lit ne rentre. Où met-on l'armoire ?", answer: 'biscornue', wrong: ['biscornu', 'biscornus', 'bisou'], pt: 'Um cômodo torto onde não cabe nenhuma cama. Onde a gente põe o guarda-roupa?' },
        { speaker: 'them', text: 'Nulle part ! On accroche ses vêtements aux poutres.', pt: 'Em lugar nenhum! A gente pendura as roupas nas vigas.' },
        { speaker: 'you', text: 'Dans une maison neuve, le lit ne roule pas la nuit.', pt: 'Numa casa nova, a cama não sai rolando à noite.', wrong: ['Dans une maison neuf, le lit ne roule pas la nuit.', 'Dans une maison neuve, le lit ne roules pas la nuit.', 'Dans une maison neuve, le lit ne roule pas le nuit.'] },
        { speaker: 'them', text: "Ça réveille ! Une maison droite n'a pas de caractère.", pt: 'Isso acorda a gente! Casa reta não tem personalidade.' },
        { speaker: 'you', text: 'Mais elle a du chauffage. La cuisine est ____ pour une souris.', answer: 'spacieuse', wrong: ['spacieux', 'spacieuses', 'spécialité'], pt: 'Mas tem aquecimento. A cozinha é espaçosa para um camundongo.' },
        { speaker: 'them', text: 'Vous avez visité ma cuisine, à ce que je vois.', pt: 'Pelo visto, você visitou a minha cozinha.' },
        { speaker: 'you', text: 'Oui, et le ____ goutte depuis le mariage.', answer: 'robinet', wrong: ['robinets', 'robe', 'robot'], pt: 'Sim, e a torneira pinga desde o casamento.' },
        { speaker: 'them', text: 'Je sais, ma femme me le dit chaque matin.', pt: 'Eu sei, a minha mulher me diz isso toda manhã.' },
        { speaker: 'you', text: 'Les tuyaux, au moins, on peut les changer !', pt: 'Os canos, pelo menos, dá para trocar!', wrong: ['Les tuyaux, au moins, on peut leur changer !', 'Les tuyau, au moins, on peut les changer !', 'Les tuyaux, au moins, on peut les changé !'] },
        { speaker: 'them', text: 'Avec du neuf ? Ça ne chantera plus...', pt: 'Por novos? Não vão mais cantar...' },
        { speaker: 'you', text: 'Les ____ font glouglou. Vous appelez ça chanter ?', answer: 'tuyaux', wrong: ['tuyau', 'tubas', 'turbans'], pt: 'Os canos fazem gluglu. O senhor chama isso de cantar?' },
        { speaker: 'them', text: "C'est une berceuse ! Bon. Une berceuse un peu humide.", pt: 'É uma canção de ninar! Bom. Uma canção de ninar um pouco úmida.' },
        { speaker: 'you', text: 'On peut garder le charme et changer les tuyaux.', pt: 'Dá para manter o charme e trocar os canos.', wrong: ['On peux garder le charme et changer les tuyaux.', 'On peut garder le charme et changez les tuyaux.', 'On peut garde le charme et changer les tuyaux.'] },
        { speaker: 'them', text: 'Neuf dedans, tordu dehors ? Hmm. Une choucroute au chocolat.', pt: 'Novo por dentro, torto por fora? Hum. Um chucrute de chocolate.' },
        { speaker: 'you', text: 'On abat cette ____ demain. Vous aurez de la lumière.', answer: 'cloison', wrong: ['cloisons', 'cloître', 'poison'], pt: 'Vamos derrubar esta divisória amanhã. O senhor vai ter luz.' },
        { speaker: 'them', text: "De la lumière ! On verra que rien n'est droit !", pt: 'Luz! Vão ver que nada está reto!' },
        { speaker: 'you', text: 'Justement, vous en êtes fier !', pt: 'Pois é, o senhor tem orgulho disso!', wrong: ['Justement, vous y êtes fier !', 'Justement, vous êtes en fier !', 'Justement, vous en avez fier !'] },
        { speaker: 'them', text: 'Bien vu. Mais je garde un tuyau. Le plus doué.', pt: 'Bem observado. Mas vou ficar com um cano. O mais talentoso.' },
        { speaker: 'you', text: 'Avec ces voisins, on peut vite se ____ chez soi.', answer: 'sentir', wrong: ['sens', 'senti', 'servir'], pt: 'Com estes vizinhos, a gente logo pode se sentir em casa.' },
        { speaker: 'them', text: 'Restez dîner ! Et tenez la table, elle glisse.', pt: 'Fique para o jantar! E segure a mesa, ela escorrega.' },
      ],
    },
    {
      scene: "Le toit de Monsieur Schmitt fuit, une cigogne habite dessus, et il refuse d'y toucher. Il faut trouver une solution.",
      scenePt: 'O telhado do Monsieur Schmitt tem goteiras, uma cegonha mora em cima dele, e ele se recusa a mexer. É preciso achar uma solução.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Chut ! Ne marchez pas si fort. Elle couve.', pt: 'Psiu! Não pise tão forte. Ela está chocando.' },
        { speaker: 'you', text: 'La ____ fuit au-dessus du lit. Vous dormez où ?', answer: 'toiture', wrong: ['toitures', 'torture', 'tortue'], pt: 'O telhado tem goteira em cima da cama. Onde o senhor dorme?' },
        { speaker: 'them', text: "Dans la baignoire. C'est pratique quand il pleut.", pt: 'Na banheira. É prático quando chove.' },
        { speaker: 'you', text: 'Une cigogne vit sur le ____. Elle est là depuis longtemps ?', answer: 'pignon', wrong: ['pignons', 'pigeon', 'piano'], pt: 'Uma cegonha mora na empena. Ela está ali faz tempo?' },
        { speaker: 'them', text: "Onze ans. Elle s'appelle Berthe. C'est ma locataire.", pt: 'Onze anos. Ela se chama Berthe. É minha inquilina.' },
        { speaker: 'you', text: 'Et elle paie un loyer, Berthe ?', pt: 'E a Berthe paga aluguel?', wrong: ['Et elle payes un loyer, Berthe ?', 'Et elle paie une loyer, Berthe ?', 'Et elle payer un loyer, Berthe ?'] },
        { speaker: 'them', text: 'En grenouilles. Vous proposez quoi ? Pas de bruit !', pt: 'Em sapos. O que você propõe? Sem barulho!' },
        { speaker: 'you', text: 'On attend que les petits partent, puis on répare.', pt: 'A gente espera os filhotes irem embora, depois conserta.', wrong: ['On attend que les petits partir, puis on répare.', 'On attends que les petits partent, puis on répare.', 'On attend que les petits partons, puis on répare.'] },
        { speaker: 'them', text: 'Et jusque-là ? Il pleut sur mon oreiller !', pt: 'E até lá? Está chovendo no meu travesseiro!' },
        { speaker: 'you', text: "Tu peux m'____ ce week-end ?", answer: 'héberger', wrong: ['héberge', 'hébergeons', 'hébergez'], pt: 'Você pode me hospedar neste fim de semana?' },
        { speaker: 'them', text: 'Vous dormez dans un bus ! Vous voulez dormir chez moi ?', pt: 'Você dorme num ônibus! Quer dormir na minha casa?' },
        { speaker: 'you', text: 'Non, je vous propose mon bus !', pt: 'Não, estou oferecendo o meu ônibus ao senhor!', wrong: ['Non, je propose vous mon bus !', 'Non, je vous propose ma bus !', 'Non, je vous proposer mon bus !'] },
        { speaker: 'them', text: 'Oh. Il est droit, votre bus ?', pt: 'Oh. Ele é reto, o seu ônibus?' },
        { speaker: 'you', text: "Un projet un peu ____. Vous allez l'adorer.", answer: 'bancal', wrong: ['bancale', 'bancaux', 'banc'], pt: 'Um projeto meio bambo. O senhor vai adorar.' },
        { speaker: 'them', text: 'Un bus bancal ! Et Berthe, elle ne sera pas triste ?', pt: 'Um ônibus bambo! E a Berthe, não vai ficar triste?' },
        { speaker: 'you', text: 'On lui construit un nid neuf, de travers.', pt: 'A gente constrói um ninho novo para ela, torto.', wrong: ['On la construit un nid neuf, de travers.', 'On lui construis un nid neuf, de travers.', 'On lui construit une nid neuve, de travers.'] },
        { speaker: 'them', text: "De travers... Vous commencez à comprendre l'architecture.", pt: 'Torto... Você está começando a entender de arquitetura.' },
        { speaker: 'you', text: "Une ____ danse sur l'échelle. On l'appelle aussi ?", answer: 'électricienne', wrong: ['électricien', 'électricités', 'élections'], pt: 'Uma eletricista dança na escada. Chamamos a moça também?' },
        { speaker: 'them', text: "Pour quoi faire ? Berthe n'a pas la télé.", pt: 'Para quê? A Berthe não tem TV.' },
        { speaker: 'you', text: 'Pas de toit, pas de sol... Il y a du ____ !', answer: 'boulot', wrong: ['boulots', 'bouleau', 'bureau'], pt: 'Sem telhado, sem chão... Tem muito trabalho pela frente!' },
        { speaker: 'them', text: "Marché conclu. Vous tenez l'échelle, elle est un peu... penchée.", pt: 'Negócio fechado. Você segura a escada, ela é um pouco... inclinada.' },
      ],
    },
  ],
}
