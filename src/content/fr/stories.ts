import type { Cefr } from '../types.ts'
import type { CityStory } from '../en/stories.ts'

// The characters of the French trip, all different from the ones of the other courses.

export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Capitã Solange, da ponte do Oiapoque', about: 'De Macapá, a estrada vai até a ponte que liga o Brasil à Guiana Francesa. Antes de abrir a cancela, ela confere todo o francês que você aprendeu no Brasil.' },
  A2: { name: 'Inspetor Wilner, do porto de Cap-Haïtien', about: 'O navio para o Canadá já apitou. Ele só carimba a passagem de quem mostra, por escrito, todo o francês da Guiana ao Haiti.' },
  B1: { name: 'Comandante Amel, do porto de Túnis', about: 'Ninguém atravessa o Mediterrâneo sem a prova dela: todo o francês do trecho, do Canadá à Tunísia.' },
  B2: { name: 'Madame Eugénie, guardiã da Torre Eiffel', about: 'Carimba o último visto da viagem. Antes, confere por escrito todo o francês da Europa, de Mônaco a Paris.' },
}

export const FINAL_BOSS = {
  icon: '🤺',
  name: "D'Artagnan e os Três Mosqueteiros, da guarda do rei",
  about: 'Athos, Porthos, Aramis e D\'Artagnan esperam ao pé da torre, de espada na mão. "Um por todos e todos por um", mas só para quem responde a tudo o que a viagem ensinou, do Brasil a Paris.',
}

export const STORIES: Record<string, CityStory> = {
  'fr:a1:01': {
    boss: { name: 'Madame Odette, da padaria da esquina', icon: '👩🏻‍🍳', about: 'Veio da França há 30 anos e guarda, atrás do balcão, o mapa da estrada até Paris. Só entrega a quem pedir, em francês, muito mais do que um pãozinho.' },
    curiosity: {
      pt: 'Você já fala um pouco de francês sem saber: abajur vem de "abat-jour", buquê de "bouquet", garagem de "garage" e batom de "bâton". Cuidado só com as que enganam: em francês, "bâton" é um pedaço de pau.',
      fr: 'Vous parlez déjà un peu français sans le savoir : « abajur » vient de « abat-jour », « buquê » de « bouquet », « garagem » de « garage » et « batom » de « bâton ». Attention aux mots qui trompent : en français, un bâton est un morceau de bois.',
    },
  },
  'fr:a1:02': {
    boss: { name: 'Dona Ivone, rendeira da Lagoa', icon: '👵🏼', about: 'Faz renda de bilro sem olhar para os dedos e aprendeu francês com os turistas da praia. Cada resposta certa é um nó; cada erro, ela desmancha a renda inteira.' },
    curiosity: {
      pt: 'A ponte Hercílio Luz, de 1926, é a maior ponte pênsil do Brasil. Ela passou décadas fechada para obras e reabriu no fim de 2019. Muita gente de Florianópolis atravessou a ponte a pé pela primeira vez naquele dia.',
      fr: "Le pont Hercílio Luz, de 1926, est le plus long pont suspendu du Brésil. Il est resté fermé pendant des décennies et il a rouvert à la fin de 2019. Ce jour-là, beaucoup d'habitants l'ont traversé à pied pour la première fois.",
    },
  },
  'fr:a1:03': {
    boss: { name: 'Seu Casimiro, jardineiro da estufa', icon: '👨🏻‍🌾', about: 'Cuida das flores do Jardim Botânico com luvas de lã, porque em Curitiba faz as quatro estações no mesmo dia. Só abre a estufa para quem conversa com as plantas em francês.' },
    curiosity: {
      pt: 'O Jardim Botânico de Curitiba abriu em 1991. Na frente da estufa de vidro há um jardim à francesa, com canteiros em desenhos geométricos, no estilo dos jardins dos palácios da França.',
      fr: 'Le jardin botanique de Curitiba a ouvert en 1991. Devant la serre en verre, il y a un jardin à la française, avec des dessins géométriques, dans le style des jardins des palais de France.',
    },
  },
  'fr:a1:04': {
    boss: { name: 'Barão Adelino, do Museu Imperial', icon: '🧐', about: 'Diz que é descendente da corte e recebe os visitantes de pantufas e monóculo. No salão dele só se fala francês, como no tempo do imperador.' },
    curiosity: {
      pt: 'Santos Dumont, que voou com o 14-Bis em Paris em 1906, tinha uma casa em Petrópolis, a Encantada. A escada tem degraus recortados: só dá para começar a subir com o pé direito.',
      fr: "Santos-Dumont, qui a volé avec le 14-bis à Paris en 1906, avait une maison à Petrópolis, « l'Enchantée ». Les marches de l'escalier sont découpées : on doit commencer à monter avec le pied droit.",
    },
  },
  'fr:a1:05': {
    boss: { name: 'Capitão Zeca, da lancha do cânion', icon: '🧔🏽', about: 'Conhece cada pedra do lago e desliga o motor no meio do cânion. Só liga de novo quando alguém pedir, em francês, o almoço completo.' },
    curiosity: {
      pt: 'O lago de Furnas nasceu nos anos 1960, quando a água de uma usina hidrelétrica cobriu os vales. É tão grande que os mineiros, que não têm praia, o chamam de Mar de Minas.',
      fr: "Le lac de Furnas est né dans les années 1960, quand l'eau d'un barrage a couvert les vallées. Il est si grand que les habitants du Minas Gerais, qui n'ont pas de plage, l'appellent « la mer de Minas ».",
    },
  },
  'fr:a1:06': {
    boss: { name: 'Dona Divina, da pamonharia', icon: '👩🏽‍🌾', about: 'Rala o milho antes do sol nascer e guarda a receita da pamonha num caderno todo em francês. Quem quiser provar vai ter que ler em voz alta.' },
    curiosity: {
      pt: 'Goiânia tem um dos maiores conjuntos de prédios art déco do Brasil, dos anos 1930 e 1940. O nome do estilo é francês: vem de « arts décoratifs », de uma exposição de Paris em 1925.',
      fr: "Goiânia a l'un des plus grands ensembles de bâtiments art déco du Brésil, des années 1930 et 1940. Le nom du style est français : il vient des « arts décoratifs », d'une exposition à Paris en 1925.",
    },
  },
  'fr:a1:07': {
    boss: { name: 'Nhá Jacira, do capim dourado', icon: '👩🏿‍🦳', about: 'Costura o capim dourado à luz da lamparina e conhece todas as trilhas do cerrado. Só mostra o caminho das dunas a quem entende direções em francês.' },
    curiosity: {
      pt: 'Nos fervedouros do Jalapão, ninguém afunda. A água nasce debaixo da areia com tanta força que empurra a pessoa para cima, e ela fica boiando sem fazer nada.',
      fr: "Dans les « fervedouros » du Jalapão, personne ne coule. L'eau sort sous le sable avec tant de force qu'elle pousse les gens vers le haut : on flotte sans rien faire.",
    },
  },
  'fr:a1:08': {
    boss: { name: 'Doutor Amadeu, médico de trilha', icon: '👨🏾‍⚕️', about: 'Atende dentro da gruta, com uma lanterna na testa, quem torceu o pé na subida. A consulta é grátis, mas você tem que explicar em francês onde dói.' },
    curiosity: {
      pt: 'No Poço Encantado, na Chapada Diamantina, um raio de sol entra pela gruta em alguns meses do ano e pinta a água de azul. A água é tão clara que se veem as pedras do fundo, a dezenas de metros.',
      fr: "Au Poço Encantado, dans la Chapada Diamantina, un rayon de soleil entre dans la grotte pendant quelques mois de l'année et colore l'eau en bleu. L'eau est si claire qu'on voit les pierres au fond, à des dizaines de mètres.",
    },
  },
  'fr:a1:09': {
    boss: { name: 'Tia Marluce, da loja de praia', icon: '👩🏽‍🦱', about: 'Vende chapéu, canga e boia debaixo de um coqueiro e nunca perdeu uma pechincha. Com ela, só leva desconto quem pechincha em francês.' },
    curiosity: {
      pt: 'As piscinas naturais de Maragogi ficam a uns seis quilômetros da praia e só aparecem na maré baixa. Elas fazem parte da Costa dos Corais, uma área protegida que vai de Alagoas a Pernambuco.',
      fr: "Les piscines naturelles de Maragogi sont à environ six kilomètres de la plage et n'apparaissent qu'à marée basse. Elles font partie de la Costa dos Corais, une zone protégée entre l'Alagoas et le Pernambouc.",
    },
  },
  'fr:a1:10': {
    boss: { name: 'DJ Severino, do forró na duna', icon: '🧑🏽‍🎤', about: 'Toca sanfona em cima do bugue e mistura forró com música francesa. A festa só começa quando alguém pedir a próxima canção sem errar uma palavra.' },
    curiosity: {
      pt: 'A cidade de Natal foi fundada em 25 de dezembro de 1599 e ganhou o nome por causa da data. O forte dela, em forma de estrela, se chama Forte dos Reis Magos, porque começou a ser construído em um 6 de janeiro.',
      fr: "La ville de Natal a été fondée le 25 décembre 1599 et son nom veut dire « Noël ». Son fort, en forme d'étoile, s'appelle le Fort des Rois mages, parce que sa construction a commencé un 6 janvier.",
    },
  },
  'fr:a1:11': {
    boss: { name: 'Dona Raimunda, erveira do Ver-o-Peso', icon: '👩🏽‍🔬', about: 'Tem um vidrinho para cada problema: amor, dinheiro e até prova de francês. O último ela só vende a quem prova que não precisa dele.' },
    curiosity: {
      pt: 'O nome do mercado Ver-o-Peso vem do tempo da colônia. Ali ficava a balança oficial, onde se pesavam as mercadorias que chegavam pelo rio para cobrar os impostos. Era preciso « ver o peso ».',
      fr: "Le nom du marché Ver-o-Peso vient de l'époque coloniale. Là se trouvait la balance officielle, où on pesait les produits qui arrivaient par le fleuve pour calculer les impôts. Il fallait « voir le poids ».",
    },
  },
  'fr:a1:12': {
    boss: { name: 'Professor Waldemar, do Marco Zero', icon: '👨🏿‍🏫', about: 'Dá aula com um pé em cada hemisfério e é o último brasileiro antes da fronteira. Quer ter certeza de que você sai do país sabendo se virar em francês.' },
    curiosity: {
      pt: 'A linha do Equador passa por Macapá. No estádio da cidade, o Zerão, ela fica perto da linha do meio do campo: dizem que cada time defende um hemisfério.',
      fr: "La ligne de l'équateur traverse Macapá. Dans le stade de la ville, le « Zerão », elle passe près de la ligne du milieu du terrain : on dit que chaque équipe défend un hémisphère.",
    },
  },
  'fr:a2:01': {
    boss: { name: 'Madame Clotilde, do guichê da prefeitura', icon: '👩🏾‍💼', about: 'Tem um carimbo para cada coisa e um formulário para pedir o carimbo. Só libera a sua ficha se você responder a tudo em francês, sem rasurar.' },
    curiosity: {
      pt: 'No carnaval de Caiena, a rainha é a Touloulou: uma mulher fantasiada da cabeça aos pés, com máscara e luvas. Ninguém sabe quem ela é. No baile, é ela quem tira os homens para dançar, e eles não podem recusar.',
      fr: "Au carnaval de Cayenne, la reine est la Touloulou : une femme déguisée de la tête aux pieds, avec un masque et des gants. Personne ne sait qui elle est. Au bal, c'est elle qui invite les hommes à danser, et ils ne peuvent pas refuser.",
    },
  },
  'fr:a2:02': {
    boss: { name: 'Doutor Orbital, chefe da contagem regressiva', icon: '👨🏿‍🚀', about: 'Conta de dez a zero até para fritar um ovo. O foguete só sobe quando todas as respostas estiverem certas, e ele já está no três.' },
    curiosity: {
      pt: 'Kourou fica perto da linha do Equador. Ali a Terra gira mais depressa, e isso dá um empurrão de graça aos foguetes. O primeiro Ariane partiu de lá na véspera do Natal de 1979.',
      fr: "Kourou est près de l'équateur. Là, la Terre tourne plus vite, et cela donne un coup de pouce gratuit aux fusées. La première Ariane est partie de là la veille de Noël 1979.",
    },
  },
  'fr:a2:03': {
    boss: { name: 'Guardião Lucien, das chaves perdidas', icon: '👮🏾‍♂️', about: 'Guarda um molho com cem chaves e esqueceu qual abre cada porta. Interroga em francês todo visitante, para ver se alguém confessa que sabe.' },
    curiosity: {
      pt: 'Milhares de condenados chegavam da França por Saint-Laurent-du-Maroni. Henri Charrière, o Papillon, passou por esse presídio e contou a sua história num livro famoso, que virou filme.',
      fr: 'Des milliers de condamnés arrivaient de France par Saint-Laurent-du-Maroni. Henri Charrière, dit Papillon, est passé par ce bagne et a raconté son histoire dans un livre célèbre, devenu un film.',
    },
  },
  'fr:a2:04': {
    boss: { name: 'Mademoiselle Aurore, bibliotecária do silêncio', icon: '👩🏿‍🏫', about: 'Ouve uma página virar a três ruas de distância. Só empresta o livro mais raro a quem prova, em voz baixa, que entende cada frase.' },
    curiosity: {
      pt: 'A Biblioteca Schoelcher foi construída em Paris. Depois, foi desmontada, atravessou o oceano de navio e foi montada de novo em Fort-de-France, onde abriu em 1893.',
      fr: "La bibliothèque Schoelcher a été construite à Paris. Ensuite, elle a été démontée, elle a traversé l'océan en bateau et elle a été remontée à Fort-de-France, où elle a ouvert en 1893.",
    },
  },
  'fr:a2:05': {
    boss: { name: 'Professor Basalto, o vulcanólogo', icon: '👨🏽‍🔬', about: 'Dorme ao lado do sismógrafo e acorda com qualquer espirro da montanha. Quer saber se você entenderia, em francês, uma ordem de evacuação.' },
    curiosity: {
      pt: 'Em 8 de maio de 1902, a Monte Pelée destruiu a cidade de Saint-Pierre em poucos minutos e matou quase 30 mil pessoas. Um dos raros sobreviventes, Cyparis, estava preso numa cela de paredes grossas.',
      fr: 'Le 8 mai 1902, la montagne Pelée a détruit la ville de Saint-Pierre en quelques minutes et a tué presque 30 000 personnes. Un des rares survivants, Cyparis, était enfermé dans une cellule aux murs épais.',
    },
  },
  'fr:a2:06': {
    boss: { name: 'Capitão Anselme, do veleiro remendado', icon: '🧔🏾‍♂️', about: 'O barco dele tem mais remendo do que vela, mas nunca afundou. Só leva a bordo quem entende as ordens em francês antes que a onda chegue.' },
    curiosity: {
      pt: "O doce típico de Les Saintes é uma tortinha chamada « tourment d'amour », tormento de amor. Conta-se que as mulheres da ilha a preparavam enquanto esperavam os maridos voltarem da pesca.",
      fr: "Le gâteau typique des Saintes est une petite tarte qui s'appelle « tourment d'amour ». On raconte que les femmes de l'île la préparaient en attendant leurs maris partis à la pêche.",
    },
  },
  'fr:a2:07': {
    boss: { name: 'Tio Raymond, guia do nevoeiro', icon: '👨🏿‍🌾', about: 'Sobe o vulcão de chinelo e some na neblina a cada curva. Vai gritando as instruções em francês lá da frente, e quem não entende fica para trás.' },
    curiosity: {
      pt: 'La Soufrière é o ponto mais alto das Pequenas Antilhas, com 1.467 metros. Os moradores a chamam de « la vieille dame », a velha senhora, e ela ainda solta fumaça.',
      fr: "La Soufrière est le point le plus haut des Petites Antilles, avec 1 467 mètres. Les habitants l'appellent « la vieille dame », et elle fume encore.",
    },
  },
  'fr:a2:08': {
    boss: { name: 'Mamie Fleurette, jardineira de colibris', icon: '👵🏿', about: 'Conhece cada flor pelo nome e cada família da ilha pelos segredos. Antes de abrir o portão, quer saber em francês quem é quem na sua.' },
    curiosity: {
      pt: 'O jardim botânico de Deshaies fica numa antiga propriedade de Coluche, um humorista muito querido na França. E a cidade serve de cenário para uma série de TV inglesa, em que há sempre um crime no paraíso.',
      fr: 'Le jardin botanique de Deshaies se trouve dans une ancienne propriété de Coluche, un humoriste très aimé en France. Et la ville sert de décor à une série télé anglaise, où il y a toujours un crime au paradis.',
    },
  },
  'fr:a2:09': {
    boss: { name: 'Monsieur Gaspard, joalheiro do porto', icon: '🤵🏼', about: 'Olha primeiro para os seus sapatos, depois para você. Atende só em francês e finge que não ouviu quando alguém pede desconto.' },
    curiosity: {
      pt: 'São Bartolomeu foi da Suécia por quase cem anos, até 1878. Por isso a capital se chama Gustavia, em homenagem ao rei Gustavo III, e ainda há placas de rua em sueco.',
      fr: "Saint-Barthélemy a été suédoise pendant presque cent ans, jusqu'en 1878. C'est pourquoi la capitale s'appelle Gustavia, en l'honneur du roi Gustave III, et il y a encore des plaques de rue en suédois.",
    },
  },
  'fr:a2:10': {
    boss: { name: 'Tante Yolande, rainha das especiarias', icon: '👩🏿‍🍳', about: 'Prova tudo com a mesma colher e adivinha de onde você vem pelo jeito de pedir pimenta. Uma palavra errada e ela dobra a dose.' },
    curiosity: {
      pt: 'A ilha de São Martinho é dividida entre a França e os Países Baixos desde 1648. Dá para tomar café num país e almoçar no outro sem mostrar o passaporte.',
      fr: "L'île de Saint-Martin est partagée entre la France et les Pays-Bas depuis 1648. On peut prendre le café dans un pays et déjeuner dans l'autre sans montrer son passeport.",
    },
  },
  'fr:a2:11': {
    boss: { name: 'Mestre Ti-Jo, o fazedor de máscaras', icon: '👨🏿‍🎨', about: 'Faz uma máscara para cada mentira que ouve, e o ateliê já não tem parede livre. Pergunta tudo em francês, de olho na sua expressão.' },
    curiosity: {
      pt: 'Os artesãos de Jacmel são famosos pelas máscaras de papel machê: dragões, zebras, diabos e frutas gigantes. No carnaval, elas saem do ateliê e tomam as ruas da cidade.',
      fr: "Les artisans de Jacmel sont célèbres pour leurs masques en papier mâché : des dragons, des zèbres, des diables et des fruits géants. Au carnaval, ils sortent de l'atelier et envahissent les rues de la ville.",
    },
  },
  'fr:a2:12': {
    boss: { name: 'General Toussine, sentinela da Citadelle', icon: '💂🏿‍♀️', about: 'Guarda a fortaleza no alto da montanha e nunca deixou passar um inimigo nem um erro de concordância. É a última porta antes do navio.' },
    curiosity: {
      pt: 'O Haiti ficou independente em 1804, depois de uma revolução feita por pessoas escravizadas. A Citadelle Laferrière foi construída logo depois, no alto de uma montanha, para defender a liberdade do novo país.',
      fr: "Haïti est devenu indépendant en 1804, après une révolution menée par des personnes esclaves. La Citadelle Laferrière a été construite juste après, en haut d'une montagne, pour défendre la liberté du nouveau pays.",
    },
  },
  'fr:b1:01': {
    boss: { name: 'Capitão Gédéon, do cargueiro Le Têtu', icon: '👨🏻‍✈️', about: 'Só deixa a carga descer depois de três perguntas e um café. Diz que navio pesado se carrega com palavras leves.' },
    curiosity: {
      pt: 'Trois-Rivières fica no encontro do rio Saint-Maurice com o São Lourenço. Ilhas dividem a foz em três braços, e daí veio o nome: três rios que, na verdade, são um só.',
      fr: "Trois-Rivières se trouve à la rencontre de la rivière Saint-Maurice et du fleuve Saint-Laurent. Des îles divisent l'embouchure en trois bras : trois rivières qui, en vérité, n'en sont qu'une.",
    },
  },
  'fr:b1:02': {
    boss: { name: 'Monitora Solveig, rainha da pista preta', icon: '⛷️', about: 'Desce a montanha de costas enquanto corrige o seu sotaque. Nunca caiu, e nunca deixou ninguém esquecer isso.' },
    curiosity: {
      pt: 'No Quebec existe uma palavra para o frio que gruda: a neve boa para bola é "neige collante". Mont-Tremblant quer dizer "montanha que treme", nome ligado às lendas dos povos algonquinos.',
      fr: 'Au Québec, on a un mot pour la neige parfaite pour les boules : la « neige collante ». Mont-Tremblant veut dire « la montagne qui tremble », un nom lié aux légendes des peuples algonquins.',
    },
  },
  'fr:b1:03': {
    boss: { name: 'Dona Florida, da galeria torta', icon: '🖼️', about: 'Pendura os quadros tortos de propósito, para ver quem percebe. Compra e vende opiniões, desde que bem conjugadas.' },
    curiosity: {
      pt: 'Nos anos 1980, artistas de rua de Baie-Saint-Paul fizeram uma festa com pernas de pau e malabares. Foi dali que nasceu o Cirque du Soleil.',
      fr: "Dans les années 1980, des artistes de rue de Baie-Saint-Paul ont fait une fête avec des échasses et des jongleurs. C'est là qu'est né le Cirque du Soleil.",
    },
  },
  'fr:b1:04': {
    boss: { name: 'Guarda-florestal Ulric, amigo do eco', icon: '🦉', about: 'Conversa com o fiorde e espera a resposta. O eco dele já fala francês melhor do que muita gente.' },
    curiosity: {
      pt: 'O fiorde do Saguenay foi cavado por geleiras. Em cima corre água doce do rio; embaixo, água salgada e gelada do mar, com peixes que vivem no oceano Ártico.',
      fr: "Le fjord du Saguenay a été creusé par des glaciers. En surface coule l'eau douce de la rivière ; au fond, l'eau salée et glacée de la mer, avec des poissons de l'Arctique.",
    },
  },
  'fr:b1:05': {
    boss: { name: 'Doutora Bérangère, ouvinte de baleias', icon: '🐳', about: 'Reconhece cada baleia pelo sopro e cada turista pelo casaco emprestado. Só acredita em quem anota tudo.' },
    curiosity: {
      pt: 'Em Tadoussac, o fiorde encontra o rio São Lourenço e a água fica cheia de comida. Por isso as baleias vêm tão perto que dá para vê-las das pedras, sem barco.',
      fr: "À Tadoussac, le fjord rencontre le Saint-Laurent et l'eau se remplit de nourriture. C'est pourquoi les baleines viennent si près qu'on peut les voir depuis les rochers, sans bateau.",
    },
  },
  'fr:b1:06': {
    boss: { name: 'Seu Hyacinthe, contador de goélands', icon: '🪶', about: 'Conta as aves do rochedo uma por uma e recomeça do zero quando alguém espirra. Está nisso desde 1974.' },
    curiosity: {
      pt: 'O rochedo de Percé pesa cerca de cinco milhões de toneladas e já teve mais de um arco. Um deles desabou em 1845, com um barulho que assustou a vila inteira.',
      fr: "Le rocher Percé pèse environ cinq millions de tonnes et il avait autrefois plus d'une arche. L'une d'elles s'est écroulée en 1845, avec un bruit qui a effrayé tout le village.",
    },
  },
  'fr:b1:07': {
    boss: { name: 'Tia Évangéline, memória da vila acadiana', icon: '🪡', about: 'Costura a história da família em colchas de retalhos. Se você errar uma palavra, ela borda o erro para ninguém esquecer.' },
    curiosity: {
      pt: 'Em 1755, os ingleses expulsaram milhares de acadianos das suas terras. Muitos voltaram a pé, e todo dia 15 de agosto o povo sai fazendo barulho com panelas: é o "tintamarre".',
      fr: "En 1755, les Anglais ont chassé des milliers d'Acadiens de leurs terres. Beaucoup sont revenus à pied et, chaque 15 août, tout le monde sort faire du bruit avec des casseroles : c'est le « tintamarre ».",
    },
  },
  'fr:b1:08': {
    boss: { name: 'Faroleiro Cyprien, domador de vento', icon: '🧣', about: 'Amarra as frases para o vento não levar. Já perdeu três chapéus e uma conjugação inteira.' },
    curiosity: {
      pt: 'As Ilhas da Madalena são ligadas por longas faixas de areia. O vento sopra tanto que muitas casas são pintadas de cores fortes para os pescadores acharem o caminho na neblina.',
      fr: 'Les îles de la Madeleine sont reliées par de longues bandes de sable. Le vent souffle si fort que beaucoup de maisons sont peintes de couleurs vives, pour que les pêcheurs retrouvent leur chemin dans la brume.',
    },
  },
  'fr:b1:09': {
    boss: { name: 'Madame Rosalba, ex-contrabandista', icon: '🥃', about: 'Hoje vende chá, mas pisca o olho quando diz "chá". Sabe de cor todos os esconderijos da ilha.' },
    curiosity: {
      pt: 'Saint-Pierre e Miquelon é França, com euro e baguete, a poucos quilômetros do Canadá. Na época da Lei Seca americana, a ilha virou depósito de bebida, e até casas foram feitas com as caixas de uísque.',
      fr: "Saint-Pierre-et-Miquelon, c'est la France, avec l'euro et la baguette, à quelques kilomètres du Canada. Pendant la prohibition américaine, l'île est devenue un dépôt d'alcool, et on a même construit des maisons avec les caisses de whisky.",
    },
  },
  'fr:b1:10': {
    boss: { name: 'Senhora Benjelloun, arquiteta de arranha-céus', icon: '👷🏽‍♀️', about: 'Negocia prédios como quem compra tomates. Fecha contratos só com quem conjuga o futuro sem gaguejar.' },
    curiosity: {
      pt: 'A mesquita Hassan II, em Casablanca, foi construída em parte sobre o mar. O minarete tem cerca de 200 metros, e o teto da sala de oração se abre para o céu.',
      fr: "La mosquée Hassan II, à Casablanca, a été construite en partie sur la mer. Son minaret mesure environ 200 mètres, et le toit de la salle de prière s'ouvre sur le ciel.",
    },
  },
  'fr:b1:11': {
    boss: { name: 'Mestre Driss, dos tanques coloridos', icon: '🧔🏽‍♂️', about: 'Tem um braço azul e outro amarelo, de tanto tingir couro. Oferece hortelã a quem erra, para aguentar o cheiro.' },
    curiosity: {
      pt: 'A medina de Fez tem milhares de ruelas, tão estreitas que os burros ainda fazem as entregas. Ali funciona a universidade al-Qarawiyyin, fundada em 859.',
      fr: "La médina de Fès a des milliers de ruelles, si étroites que les ânes font encore les livraisons. On y trouve l'université al-Quaraouiyine, fondée en 859.",
    },
  },
  'fr:b1:12': {
    boss: { name: 'Guia Itto, leitora de estrelas', icon: '🌠', about: 'Atravessa o deserto sem mapa e sem pressa. Diz que a areia repete tudo o que você fala, então fale direito.' },
    curiosity: {
      pt: 'As dunas de Merzouga passam de 100 metros de altura e mudam de cor durante o dia. De madrugada faz tanto frio que os viajantes dormem com cobertores de lã.',
      fr: 'Les dunes de Merzouga dépassent 100 mètres de haut et changent de couleur au fil de la journée. La nuit, il fait si froid que les voyageurs dorment sous des couvertures de laine.',
    },
  },
  'fr:b1:13': {
    boss: { name: 'Baraka, o contador de histórias da praça', icon: '🐍', about: 'Para a história sempre na melhor parte e passa o chapéu. O final só sai para quem responde em francês.' },
    curiosity: {
      pt: 'A praça Jemaa el-Fna é reconhecida pela Unesco por causa das pessoas: contadores de histórias, músicos e acrobatas que se apresentam ali há séculos.',
      fr: "La place Jemaa el-Fna est reconnue par l'Unesco grâce à ses gens : des conteurs, des musiciens et des acrobates qui s'y produisent depuis des siècles.",
    },
  },
  'fr:b1:14': {
    boss: { name: 'Tonton Demba, trompetista da ponte', icon: '🎷', about: 'Toca para os peixes e para quem atrasa na ponte. Cada pergunta dele começa com uma nota comprida.' },
    curiosity: {
      pt: 'Saint-Louis foi a capital do Senegal e fica numa ilha. A ponte Faidherbe, toda de ferro, tem mais de 500 metros, e a cidade recebe todo ano um grande festival de jazz.',
      fr: 'Saint-Louis a été la capitale du Sénégal et se trouve sur une île. Le pont Faidherbe, tout en fer, mesure plus de 500 mètres, et la ville accueille chaque année un grand festival de jazz.',
    },
  },
  'fr:b1:15': {
    boss: { name: 'Mame Coumba, campeã de luta', icon: '🤼🏿', about: 'Derruba um adversário por domingo e cuida da memória da ilha nos outros dias. Respeita quem cai e levanta.' },
    curiosity: {
      pt: 'A Ilha de Gorée, em frente a Dakar, guarda a memória das pessoas escravizadas levadas à força para as Américas. No Senegal, a luta tradicional enche estádios, com tambores e danças.',
      fr: "L'île de Gorée, en face de Dakar, garde la mémoire des personnes esclaves emmenées de force vers les Amériques. Au Sénégal, la lutte traditionnelle remplit les stades, avec des tambours et des danses.",
    },
  },
  'fr:b1:16': {
    boss: { name: 'Irmão Anicet, sineiro da basílica', icon: '👨🏿‍🦲', about: 'Sobe quatrocentos degraus para tocar o sino e desce para corrigir o seu francês. Nunca atrasou uma missa.' },
    curiosity: {
      pt: 'A basílica de Yamoussoukro é uma das maiores igrejas do mundo. Foi inspirada na de São Pedro, em Roma, e tem mais de 7 mil metros quadrados de vitrais.',
      fr: "La basilique de Yamoussoukro est l'une des plus grandes églises du monde. Elle s'inspire de Saint-Pierre de Rome et possède plus de 7 000 mètres carrés de vitraux.",
    },
  },
  'fr:b1:17': {
    boss: { name: 'Prisca, rainha do trânsito', icon: '🛵', about: 'Atravessa Abidjan de moto em doze minutos, buzinando em três idiomas. Aluga apartamento, conserta celular e dá conselho.' },
    curiosity: {
      pt: 'Em Abidjan nasceu o nouchi, uma gíria que mistura francês e línguas africanas. Palavras dela, como "s\'enjailler" (se divertir), já entraram nos dicionários da França.',
      fr: "C'est à Abidjan qu'est né le nouchi, un argot qui mélange le français et des langues africaines. Certains de ses mots, comme « s'enjailler », sont déjà dans les dictionnaires de France.",
    },
  },
  'fr:b1:18': {
    boss: { name: 'Dada Sèna, professora da vila flutuante', icon: '🪷', about: 'Dá aula de canoa e faz a chamada remando. Aluno que esquece a lição volta nadando.' },
    curiosity: {
      pt: 'Em Ganvié, no Benim, cerca de 20 mil pessoas moram em casas sobre a água. O povo tofinu foi para o meio do lago para escapar dos caçadores de escravizados.',
      fr: "À Ganvié, au Bénin, environ 20 000 personnes vivent dans des maisons sur l'eau. Le peuple tofinu s'est installé au milieu du lac pour échapper aux chasseurs d'esclaves.",
    },
  },
  'fr:b1:19': {
    boss: { name: 'Dadabe Rakoto, guardião dos baobás', icon: '👴🏾', about: 'Afirma ser mais novo que as árvores, mas não muito. Abraça cada baobá antes de responder.' },
    curiosity: {
      pt: 'Os baobás guardam milhares de litros de água no tronco e podem viver séculos. Dizem que os deuses os plantaram de cabeça para baixo, com as raízes para o ar.',
      fr: "Les baobabs gardent des milliers de litres d'eau dans leur tronc et peuvent vivre des siècles. On raconte que les dieux les ont plantés à l'envers, les racines en l'air.",
    },
  },
  'fr:b1:20': {
    boss: { name: 'Zafy, o lêmure que rouba sotaques', icon: '🐒', about: 'Rouba bananas, chapéus e pronúncias. Só devolve em troca de uma frase bem feita.' },
    curiosity: {
      pt: 'Os lêmures só vivem na natureza em Madagascar. Nosy Be é chamada de "ilha dos perfumes" por causa do ylang-ylang, uma flor usada em perfumes famosos.',
      fr: "Les lémuriens ne vivent à l'état sauvage qu'à Madagascar. Nosy Be est surnommée « l'île aux parfums » à cause de l'ylang-ylang, une fleur utilisée dans des parfums célèbres.",
    },
  },
  'fr:b1:21': {
    boss: { name: 'Doutora Payet, vigia do vulcão', icon: '🌡️', about: 'Mede a febre do vulcão todo dia de manhã. Quando ele ronca, ela pede silêncio e faz mais uma pergunta.' },
    curiosity: {
      pt: 'O Piton de la Fournaise é um dos vulcões mais ativos do mundo: entra em erupção, em média, mais de uma vez por ano. Em 2007, a lava chegou ao mar e aumentou a ilha.',
      fr: "Le Piton de la Fournaise est l'un des volcans les plus actifs du monde : il entre en éruption, en moyenne, plus d'une fois par an. En 2007, la lave a atteint la mer et agrandi l'île.",
    },
  },
  'fr:b1:22': {
    boss: { name: 'Capitã Solitude, do alto do Le Morne', icon: '🌄', about: 'Conta a história da montanha sem levantar a voz, e todo mundo se cala. Não aceita resposta pela metade.' },
    curiosity: {
      pt: 'Pessoas escravizadas que fugiam se escondiam nas cavernas do Le Morne. A montanha é Patrimônio da Humanidade e virou símbolo da luta pela liberdade.',
      fr: 'Des personnes esclaves en fuite se cachaient dans les grottes du Morne. La montagne est inscrite au patrimoine mondial et elle est devenue un symbole de la lutte pour la liberté.',
    },
  },
  'fr:b1:23': {
    boss: { name: 'Hortense, a ciclista mais lenta da ilha', icon: '🚴🏿‍♀️', about: 'Pedala tão devagar que as tartarugas gigantes a ultrapassam. Mesmo assim, chega sempre antes de quem tem pressa.' },
    curiosity: {
      pt: 'Em La Digue quase não há carros: todo mundo anda de bicicleta. Nas Seicheles vivem tartarugas gigantes que podem passar dos 150 anos.',
      fr: "À La Digue, il n'y a presque pas de voitures : tout le monde roule à vélo. Aux Seychelles vivent des tortues géantes qui peuvent dépasser 150 ans.",
    },
  },
  'fr:b1:24': {
    boss: { name: 'Abdou, mercador de sal', icon: '🧂', about: 'Conduz a caravana pela planície branca e conta piadas muito secas. Paga cada acerto com um cristal.' },
    curiosity: {
      pt: 'O lago Assal fica cerca de 155 metros abaixo do nível do mar e é o ponto mais baixo da África. A água é quase dez vezes mais salgada que a do oceano, e ninguém afunda.',
      fr: "Le lac Assal se trouve à environ 155 mètres sous le niveau de la mer : c'est le point le plus bas d'Afrique. Son eau est presque dix fois plus salée que celle de l'océan, et personne n'y coule.",
    },
  },
  'fr:b1:25': {
    boss: { name: 'Brutus, o gladiador aposentado', icon: '🛡️', about: 'Luta só com palavras desde que trocou a espada pela gramática. O leão dele, Minou, tem medo de pombo.' },
    curiosity: {
      pt: 'O anfiteatro de El Jem recebia cerca de 35 mil pessoas, mais do que os habitantes da cidade na época. Hoje, em vez de gladiadores, há um festival de música clássica.',
      fr: "L'amphithéâtre d'El Jem accueillait environ 35 000 personnes, plus que les habitants de la ville à l'époque. Aujourd'hui, à la place des gladiateurs, il y a un festival de musique classique.",
    },
  },
  'fr:b1:26': {
    boss: { name: 'Tante Zohra, do café azul', icon: '🫖', about: 'Lê o futuro no fundo da xícara, desde que o futuro esteja bem conjugado. É a última conversa antes do navio para a Europa.' },
    curiosity: {
      pt: 'Em Sidi Bou Saïd, as casas são brancas e as portas, azuis, por uma regra de 1915. O pintor Paul Klee passou por ali e voltou apaixonado pela cor e pela luz.',
      fr: "À Sidi Bou Saïd, les maisons sont blanches et les portes bleues, à cause d'une règle de 1915. Le peintre Paul Klee y est passé et il est revenu amoureux de la couleur et de la lumière.",
    },
  },
  'fr:b2:01': {
    boss: { name: 'Maxence, o crupiê de luvas brancas', icon: '🎩', about: 'Nunca sorri, nunca perde e nunca repete a pergunta. Só aceita aposta em francês correto.' },
    curiosity: {
      pt: 'Mônaco é o segundo menor país do mundo: cabe em pouco mais de 2 km². E os monegascos são proibidos de jogar no famoso cassino do próprio país.',
      fr: "Monaco est le deuxième plus petit pays du monde : il tient dans un peu plus de 2 km². Et les Monégasques n'ont pas le droit de jouer dans le célèbre casino de leur propre pays.",
    },
  },
  'fr:b2:02': {
    boss: { name: 'Embaixadora Keller, mediadora de conflitos', icon: '🕊️', about: 'Já fez as pazes entre dois países e entre dois vizinhos. Os vizinhos deram mais trabalho.' },
    curiosity: {
      pt: "O jato d'água de Genebra sobe a 140 metros. Ele nasceu por acaso, em 1886, como uma válvula de segurança de uma usina.",
      fr: "Le jet d'eau de Genève monte à 140 mètres. Il est né par hasard, en 1886, comme soupape de sécurité d'une usine.",
    },
  },
  'fr:b2:03': {
    boss: { name: 'Treinadora Favre, ex-campeã olímpica', icon: '🏋🏼‍♀️', about: 'Mede tudo com o cronômetro, até a sua pausa para o café. Acredita em suor, sono e subjuntivo.' },
    curiosity: {
      pt: 'O Comitê Olímpico Internacional fica em Lausanne desde 1915. Por isso a cidade se chama "Capital Olímpica".',
      fr: "Le Comité international olympique est installé à Lausanne depuis 1915. C'est pour cela que la ville s'appelle « Capitale olympique ».",
    },
  },
  'fr:b2:04': {
    boss: { name: 'Lady Blue, a cantora do lago', icon: '👩🏾‍🎤', about: 'Canta desde 1971 e sempre chega atrasada. Quem desafina na concordância não sobe ao palco com ela.' },
    curiosity: {
      pt: 'Em 1971, o cassino de Montreux pegou fogo durante um show. A fumaça sobre o lago inspirou a música "Smoke on the Water", do Deep Purple.',
      fr: 'En 1971, le casino de Montreux a brûlé pendant un concert. La fumée sur le lac a inspiré la chanson « Smoke on the Water », de Deep Purple.',
    },
  },
  'fr:b2:05': {
    boss: { name: 'Alphonse, o queijeiro que viu um óvni', icon: '🛸', about: 'Faz o melhor queijo do cantão e jura que os extraterrestres vêm buscar uma roda toda sexta-feira.' },
    curiosity: {
      pt: 'Ao lado do castelo medieval de Gruyères fica o museu de H. R. Giger, o artista suíço que desenhou o monstro do filme "Alien".',
      fr: "À côté du château médiéval de Gruyères se trouve le musée de H. R. Giger, l'artiste suisse qui a dessiné le monstre du film « Alien ».",
    },
  },
  'fr:b2:06': {
    boss: { name: 'Madame Weber, a banqueira que sabe tudo', icon: '💼', about: 'Fala cinco línguas e guarda segredo em todas. Pede três documentos antes de dizer bom-dia.' },
    curiosity: {
      pt: 'Em 2020, Luxemburgo virou o primeiro país do mundo com transporte público de graça para todos, no país inteiro.',
      fr: 'En 2020, le Luxembourg est devenu le premier pays du monde à rendre les transports publics gratuits pour tous, dans tout le pays.',
    },
  },
  'fr:b2:07': {
    boss: { name: 'Inspetor Lambert, do comissariado de Liège', icon: '🕵🏻‍♂️', about: 'Fuma um cachimbo apagado, come um waffle por pista e desconfia de quem responde rápido demais.' },
    curiosity: {
      pt: 'A escadaria de Bueren, em Liège, tem 374 degraus. Foi na cidade que nasceu Georges Simenon, o criador do comissário Maigret.',
      fr: "L'escalier de la montagne de Bueren, à Liège, a 374 marches. C'est dans cette ville qu'est né Georges Simenon, le créateur du commissaire Maigret.",
    },
  },
  'fr:b2:08': {
    boss: { name: 'Capitão Biquette, músico da cidadela', icon: '🎺', about: 'Comanda uma banda de sete saxofones e nenhum soldado. Declara guerra só a nota errada.' },
    curiosity: {
      pt: 'Adolphe Sax, o inventor do saxofone, nasceu em Dinant em 1814. Hoje, saxofones gigantes e coloridos enfeitam a ponte da cidade.',
      fr: "Adolphe Sax, l'inventeur du saxophone, est né à Dinant en 1814. Aujourd'hui, des saxophones géants et colorés décorent le pont de la ville.",
    },
  },
  'fr:b2:09': {
    boss: { name: 'Professor Bulle, cientista e quadrinista', icon: '🧪', about: 'Explica o universo em três quadrinhos e um balão. Vota sempre em branco, porque a cor é neutra.' },
    curiosity: {
      pt: 'O Atomium, de 102 metros, representa um cristal de ferro aumentado 165 bilhões de vezes. Foi construído para a Exposição de 1958 e era para ser desmontado.',
      fr: "L'Atomium, haut de 102 mètres, représente un cristal de fer agrandi 165 milliards de fois. Il a été construit pour l'Exposition de 1958 et devait être démonté.",
    },
  },
  'fr:b2:10': {
    boss: { name: 'Ginette, a rainha das pechinchas', icon: '🪆', about: 'Vende de tudo, menos barato. Quem pechincha com jeito ganha desconto; quem erra o artigo paga dobrado.' },
    curiosity: {
      pt: 'A Braderie de Lille enche a cidade no começo de setembro. Os restaurantes servem toneladas de mexilhões e disputam quem faz a maior pilha de conchas.',
      fr: 'La Braderie de Lille remplit la ville début septembre. Les restaurants servent des tonnes de moules et se disputent le plus gros tas de coquilles.',
    },
  },
  'fr:b2:11': {
    boss: { name: 'Juíza Noëlle, do tribunal do Natal', icon: '👩🏼‍⚖️', about: 'Julga o ano inteiro quem foi bonzinho e quem trocou "tu" por "vous". Bate o martelo com um pão de mel.' },
    curiosity: {
      pt: 'O mercado de Natal de Estrasburgo existe desde 1570. A catedral da cidade foi o prédio mais alto do mundo por mais de duzentos anos.',
      fr: 'Le marché de Noël de Strasbourg existe depuis 1570. La cathédrale de la ville a été le plus haut bâtiment du monde pendant plus de deux cents ans.',
    },
  },
  'fr:b2:12': {
    boss: { name: 'Monsieur Schmitt, o reformador de casas tortas', icon: '🔨', about: 'Diz que casa reta não tem personalidade. Conserta tudo, menos o próprio telhado.' },
    curiosity: {
      pt: 'Frédéric-Auguste Bartholdi, o escultor da Estátua da Liberdade, nasceu em Colmar. Na entrada da cidade há uma cópia dela com 12 metros.',
      fr: "Frédéric-Auguste Bartholdi, le sculpteur de la statue de la Liberté, est né à Colmar. À l'entrée de la ville, il y en a une copie de 12 mètres.",
    },
  },
  'fr:b2:13': {
    boss: { name: 'Chef Mado, dona do bouchon mais antigo', icon: '🥘', about: 'Cozinha com três quilos de manteiga e nenhuma balança. Se o prato voltar com comida, ela vem à mesa perguntar por quê.' },
    curiosity: {
      pt: 'Em 1895, os irmãos Lumière filmaram em Lyon a saída dos operários da fábrica deles. É um dos primeiros filmes da história.',
      fr: "En 1895, les frères Lumière ont filmé à Lyon la sortie des ouvriers de leur usine. C'est l'un des premiers films de l'histoire.",
    },
  },
  'fr:b2:14': {
    boss: { name: 'Gaspard, o guia que não tem pressa', icon: '🧗🏻‍♂️', about: 'Subiu o Mont Blanc noventa vezes e desistiu dez. Conta com mais orgulho as dez.' },
    curiosity: {
      pt: 'O Mont Blanc foi escalado pela primeira vez em 1786, por um caçador de cristais e um médico. Em 1924, Chamonix recebeu os primeiros Jogos de Inverno.',
      fr: "Le mont Blanc a été gravi pour la première fois en 1786, par un chercheur de cristaux et un médecin. En 1924, Chamonix a accueilli les premiers Jeux d'hiver.",
    },
  },
  'fr:b2:15': {
    boss: { name: 'Madame Colette, rainha das cadeiras azuis', icon: '👒', about: 'Toma sol na mesma cadeira desde 1968 e dá consulta sem ser médica. O remédio é sempre andar e conversar.' },
    curiosity: {
      pt: 'O Passeio dos Ingleses tem esse nome porque foram os ingleses que passavam o inverno em Nice que pagaram o primeiro caminho à beira-mar, por volta de 1820.',
      fr: "La Promenade des Anglais porte ce nom parce que ce sont les Anglais qui passaient l'hiver à Nice qui ont payé le premier chemin au bord de la mer, vers 1820.",
    },
  },
  'fr:b2:16': {
    boss: { name: 'Marius, o pescador que exagera', icon: '🐟', about: 'Ontem pescou uma sardinha; hoje ela já tem três metros. Só acredita em quem discute com ele até o fim.' },
    curiosity: {
      pt: 'Marselha é a cidade mais antiga da França: foi fundada por marinheiros gregos por volta de 600 antes de Cristo.',
      fr: 'Marseille est la plus ancienne ville de France : elle a été fondée par des marins grecs vers 600 avant Jésus-Christ.',
    },
  },
  'fr:b2:17': {
    boss: { name: 'Violette, a perfumista que não esquece cheiros', icon: '👃🏼', about: 'Reconhece uma pessoa pelo sabonete e uma mentira pelo suor. Pede que você descreva tudo de olhos fechados.' },
    curiosity: {
      pt: 'Os campos de lavanda de Valensole florescem entre meados de junho e meados de julho. Depois da colheita, só restam as fileiras cortadas e o perfume no ar.',
      fr: "Les champs de lavande de Valensole fleurissent entre la mi-juin et la mi-juillet. Après la récolte, il ne reste que les rangées coupées et le parfum dans l'air.",
    },
  },
  'fr:b2:18': {
    boss: { name: 'Désiré, o ator que nunca sai do papel', icon: '🃏', about: 'Pede café em versos e paga a conta morrendo em cena. Exige réplica à altura.' },
    curiosity: {
      pt: 'No século 14, sete papas moraram em Avignon, e não em Roma. Hoje, o pátio do palácio deles vira um palco no festival de teatro, todo mês de julho.',
      fr: "Au XIVe siècle, sept papes ont vécu à Avignon, et non à Rome. Aujourd'hui, la cour de leur palais devient une scène pendant le festival de théâtre, chaque mois de juillet.",
    },
  },
  'fr:b2:19': {
    boss: { name: 'Dama Carcas, a defensora da muralha', icon: '🐖', about: 'Venceu um cerco com um porco bem alimentado e muita cara de pau. Só baixa a ponte para quem argumenta bem.' },
    curiosity: {
      pt: 'A cidade murada de Carcassonne tem 52 torres e cerca de 3 km de muralhas. Quase foi demolida no século 19, e os moradores ajudaram a salvá-la.',
      fr: 'La cité de Carcassonne a 52 tours et environ 3 km de remparts. Elle a failli être démolie au XIXe siècle, et les habitants ont aidé à la sauver.',
    },
  },
  'fr:b2:20': {
    boss: { name: 'Comandante Izard, piloto de testes', icon: '👩🏻‍✈️', about: 'Pousou um avião sem trem de pouso e sem derramar o café. Desconfia de quem não lê o manual.' },
    curiosity: {
      pt: 'O Concorde, o avião supersônico, fez o seu primeiro voo em Toulouse, em 2 de março de 1969. A cidade é chamada de "cidade rosa" por causa dos tijolos.',
      fr: "Le Concorde, l'avion supersonique, a fait son premier vol à Toulouse, le 2 mars 1969. On appelle la ville « la Ville rose » à cause de ses briques.",
    },
  },
  'fr:b2:21': {
    boss: { name: 'Barão de Lagrappe, o provador de vinhos', icon: '🍷', about: 'Sente no copo a chuva de 1982 e o humor do vizinho. Cospe o vinho e engole os elogios.' },
    curiosity: {
      pt: "O Miroir d'eau, em frente à praça da Bolsa de Bordeaux, é um dos maiores espelhos d'água do mundo: 3.450 m², com só 2 cm de água.",
      fr: "Le Miroir d'eau, devant la place de la Bourse de Bordeaux, est l'un des plus grands miroirs d'eau du monde : 3 450 m², avec seulement 2 cm d'eau.",
    },
  },
  'fr:b2:22': {
    boss: { name: 'Léonard, o guarda das duas escadas', icon: '🗝️', about: 'Sempre desce pela escada em que você não está. Conhece 426 quartos e já se perdeu em todos.' },
    curiosity: {
      pt: 'A escada de Chambord tem duas espirais: uma pessoa sobe, outra desce, e as duas nunca se cruzam. O rei Francisco I passou só 72 dias no castelo.',
      fr: "L'escalier de Chambord a deux spirales : une personne monte, une autre descend, et elles ne se croisent jamais. Le roi François Ier n'a passé que 72 jours dans le château.",
    },
  },
  'fr:b2:23': {
    boss: { name: 'Capitã Jeanne, a corsária de papel passado', icon: '🦜', about: 'Pirata, não: corsária, com autorização do rei e carimbo. Discute o contrato antes da batalha.' },
    curiosity: {
      pt: 'Em Saint-Malo, a maré pode subir mais de 12 metros. A cidade murada foi quase toda destruída em 1944 e reconstruída pedra por pedra.',
      fr: 'À Saint-Malo, la marée peut monter de plus de 12 mètres. La ville fortifiée a été presque entièrement détruite en 1944, puis reconstruite pierre par pierre.',
    },
  },
  'fr:b2:24': {
    boss: { name: 'Irmão Anselme, o monge que fala demais', icon: '📿', about: 'Fez voto de silêncio três vezes e desistiu nas três. Recebe os peregrinos com perguntas e omelete.' },
    curiosity: {
      pt: 'No Mont-Saint-Michel, a diferença entre a maré baixa e a alta pode chegar a 15 metros. Depois da Revolução, a abadia virou prisão por mais de 60 anos.',
      fr: "Au Mont-Saint-Michel, la différence entre la marée basse et la marée haute peut atteindre 15 mètres. Après la Révolution, l'abbaye est devenue une prison pendant plus de 60 ans.",
    },
  },
  'fr:b2:25': {
    boss: { name: 'Arsène, o ladrão muito educado', icon: '🧤', about: 'Rouba só dos ricos, devolve o que é feio e deixa um bilhete sem erro de ortografia.' },
    curiosity: {
      pt: 'A Agulha de Étretat é uma rocha de mais de 50 metros no mar. No romance "A Agulha Oca", de 1909, o ladrão Arsène Lupin esconde ali o seu tesouro.',
      fr: "L'Aiguille d'Étretat est un rocher de plus de 50 mètres dans la mer. Dans le roman « L'Aiguille creuse », en 1909, le voleur Arsène Lupin y cache son trésor.",
    },
  },
  'fr:b2:26': {
    boss: { name: 'Marquesa de Pontchartrain, mestra de etiqueta', icon: '🪭', about: 'Corrige a sua reverência, o seu talher e o seu condicional. Sabe todos os segredos da corte e só conta em voz baixa.' },
    curiosity: {
      pt: 'A Galeria dos Espelhos, em Versalhes, tem 357 espelhos. Na época de Luís XIV, eles custavam uma fortuna e mostravam o poder do rei.',
      fr: "La galerie des Glaces, à Versailles, compte 357 miroirs. À l'époque de Louis XIV, ils coûtaient une fortune et montraient le pouvoir du roi.",
    },
  },
  'fr:b2:27': {
    boss: { name: 'Suzette, a musa que virou pintora', icon: '💃🏻', about: 'Posou para todos, reclamou de todos os retratos e pintou melhor que todos. Quer saber o que você acha, com argumentos.' },
    curiosity: {
      pt: 'Em 1910, um grupo de Montmartre amarrou um pincel no rabo de um burro e expôs o quadro com um nome inventado. Alguns críticos levaram a obra a sério.',
      fr: "En 1910, un groupe de Montmartre a attaché un pinceau à la queue d'un âne et a exposé le tableau sous un nom inventé. Certains critiques ont pris l'œuvre au sérieux.",
    },
  },
  'fr:b2:28': {
    boss: { name: 'Mestre Quentin, o carpinteiro da "floresta"', icon: '🪵', about: 'Refez o telhado com machado, como na Idade Média, e tem opinião sobre tudo. Pergunta com um lápis atrás da orelha.' },
    curiosity: {
      pt: 'O incêndio de Notre-Dame foi em 15 de abril de 2019, e a catedral reabriu em dezembro de 2024. A estrutura do telhado, feita de carvalho, é chamada de "a floresta".',
      fr: "L'incendie de Notre-Dame a eu lieu le 15 avril 2019, et la cathédrale a rouvert en décembre 2024. Sa charpente, en chêne, est surnommée « la forêt ».",
    },
  },
  'fr:b2:29': {
    boss: { name: 'Mona, a guarda que sorri de lado', icon: '🫢', about: 'Passa o dia ao lado do quadro mais famoso do mundo e aprendeu o sorriso. Ninguém sabe se ela está brincando.' },
    curiosity: {
      pt: 'Em 1911, a Mona Lisa foi roubada por um homem que tinha trabalhado no Louvre. O quadro só reapareceu dois anos depois, na Itália, e ficou ainda mais famoso.',
      fr: "En 1911, la Joconde a été volée par un homme qui avait travaillé au Louvre. Le tableau n'a réapparu que deux ans plus tard, en Italie, et il est devenu encore plus célèbre.",
    },
  },
  'fr:b2:30': {
    boss: { name: 'Gustave, o porteiro da torre', icon: '🎖️', about: 'Aperta parafusos imaginários e conhece cada um dos rebites. Guarda a última conversa da viagem para quem chegou até aqui.' },
    curiosity: {
      pt: 'A Torre Eiffel devia ser desmontada depois de 20 anos. Foi salva pela antena de rádio. No calor, o ferro se dilata, e ela pode crescer uns 15 centímetros.',
      fr: "La tour Eiffel devait être démontée au bout de 20 ans. Elle a été sauvée par son antenne radio. Quand il fait chaud, le fer se dilate et elle peut grandir d'une quinzaine de centimètres.",
    },
  },
}
