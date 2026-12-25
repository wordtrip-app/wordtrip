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
}
