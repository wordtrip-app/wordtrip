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
}
