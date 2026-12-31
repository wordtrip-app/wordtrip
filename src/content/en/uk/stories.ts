// The story of each stop of the 🎡 British trip: its boss (a fictional local character) and a
// curiosity about the place, in Portuguese and English (see ../stories.ts).

import type { Cefr } from '../../types.ts'
import type { CityStory } from '../stories.ts'

export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Agente Agatha, do porto de Nassau', about: 'Antes de o motorhome embarcar, ela abre cada mala e cada caderno: quer ver todo o inglês do trecho, do Brasil às Bahamas.' },
  A2: { name: 'Inspetor Kev, do porto de Darwin', about: 'Na saída da Austrália, ele confere as botas, os pneus e todo o inglês do trecho, de Belize a Darwin, antes de liberar o navio para a Ásia.' },
  B1: { name: 'Comandante Esperanza, do estreito', about: 'Do alto do rochedo, ela confere por escrito todo o inglês do trecho, das Filipinas a Gibraltar, antes de liberar a passagem para a Irlanda.' },
  B2: { name: 'Guarda Rowland, dos corvos da Torre', about: 'Guardião dos corvos da Torre de Londres, ele aplica a última prova escrita do trecho, de Cobh à Tower Bridge.' },
}

/** 🏆 The Final Boss of the British trip. */
export const FINAL_BOSS = {
  // Drawn as the SVG flag on screen, like Uncle Sam's.
  icon: '🇬🇧',
  name: 'Sherlock Holmes e Dr. Watson, da Baker Street',
  about: 'O detetive mais famoso do mundo investiga o seu inglês, e o Dr. Watson anota tudo. Antes de entregar a Chave de Londres, eles conferem todo o inglês da viagem, do Brasil à Tower Bridge.',
}

export const STORIES: Record<string, CityStory> = {
  'uk:a1:01': {
    boss: { name: 'Dona Cleide, da padaria da esquina', icon: '🥖', about: 'Carinhosa e fofoqueira, ela sabe os segredos da rua inteira. Ninguém parte sem tomar um café e contar os planos da viagem. Em inglês!' },
    curiosity: {
      pt: 'Por que color nos EUA e colour no Reino Unido? No começo do século XIX, o americano Noah Webster pôs em seus dicionários grafias mais curtas, como color e center, e elas pegaram no país. O app aceita as duas.',
      en: 'Why color in the USA and colour in the UK? In the early 1800s, the American Noah Webster put shorter spellings, such as color and center, in his dictionaries, and his country kept them. The app accepts both.',
    },
  },
  'uk:a1:02': {
    boss: { name: 'Seu Raimundo, da balsa do Rio Branco', icon: '🛶', about: 'Calmo e desconfiado, já viu muito viajante prometer que voltava e continua contando. Antes de atravessar o rio, ele quer ouvir o seu inglês.' },
    curiosity: {
      pt: 'Boa Vista é a única capital brasileira que fica toda ao norte da linha do Equador. As avenidas do centro foram planejadas em forma de leque, a partir de uma praça.',
      en: 'Boa Vista is the only Brazilian state capital that is entirely north of the Equator. The avenues in the centre were planned in the shape of a fan, starting from one square.',
    },
  },
  'uk:a1:03': {
    boss: { name: 'Miss Shanta, da barraca do Seawall', icon: '🌶️', about: 'Afiada e risonha, vende petiscos com molho de pimenta à beira do mar. O molho é o teste: quem erra a resposta ganha uma colher a mais.' },
    curiosity: {
      pt: 'A Guiana é o único país da América do Sul que tem o inglês como língua oficial. Boa parte da costa, com Georgetown, fica abaixo do nível da maré alta, e um longo paredão segura o mar.',
      en: 'Guyana is the only country in South America with English as its official language. Much of the coast, Georgetown included, is below the level of high tide, and a long wall holds back the sea.',
    },
  },
  'uk:a1:04': {
    boss: { name: 'Winston, o carregador de noz-moscada', icon: '🧺', about: 'Tem 15 anos, um cesto na cabeça e muita pressa. Sobe a ladeira duas vezes enquanto você amarra o tênis, e ainda faz perguntas no caminho.' },
    curiosity: {
      pt: 'Granada é conhecida como a Ilha das Especiarias e é um dos grandes produtores de noz-moscada do mundo. A noz-moscada aparece até na bandeira do país.',
      en: 'Grenada is known as the Island of Spice and is one of the world’s big producers of nutmeg. There is even a nutmeg on the country’s flag.',
    },
  },
  'uk:a1:05': {
    boss: { name: 'Madame Celestine, a costureira do carnaval', icon: '🪡', about: 'Rainha exigente, olha a sua roupa por cima dos óculos como quem ainda pode consertar tudo até a meia-noite. O seu inglês também passa pela prova.' },
    curiosity: {
      pt: 'O steelpan, o tambor de aço do carnaval, nasceu em Trinidad no século XX. Os primeiros eram feitos de latas e de tambores de óleo, e hoje ele é o instrumento nacional do país.',
      en: 'The steelpan, the steel drum of Carnival, was born in Trinidad in the 20th century. The first ones were made from tins and oil drums, and today it is the national instrument of the country.',
    },
  },
  'uk:a1:06': {
    boss: { name: 'Papa Bois, o guardião da mata', icon: '🌿', about: 'Lenda do folclore de Trinidad, protege os bichos e a floresta em volta do lago. É muito educado, e é melhor ser educado com ele também.' },
    curiosity: {
      pt: 'O Pitch Lake é o maior depósito natural de asfalto do mundo, com cerca de 40 hectares. Dá para andar em quase toda a superfície, mas quem fica parado começa a afundar devagar.',
      en: 'The Pitch Lake is the largest natural deposit of asphalt in the world, about 40 hectares in size. You can walk on most of it, but if you stand still, you slowly start to sink.',
    },
  },
  'uk:a1:07': {
    boss: { name: 'Keisha, a fiscal das tartarugas', icon: '🐢', about: 'Tem 10 anos e leva o trabalho muito a sério. Nesta praia, as tartarugas vêm primeiro, ela vem em segundo e você, em último. E fale baixo!' },
    curiosity: {
      pt: 'A floresta da serra de Tobago é protegida por lei desde 1776: é uma das reservas florestais mais antigas do mundo. Nas praias, entre março e agosto, as tartarugas-de-couro sobem à noite para pôr ovos.',
      en: 'The forest on Tobago’s main ridge has been protected by law since 1776: it is one of the oldest forest reserves in the world. On the beaches, from March to August, leatherback turtles come up at night to lay their eggs.',
    },
  },
  'uk:a1:08': {
    boss: { name: 'Doutor Ignatius, das ervas', icon: '🍵', about: 'Excêntrico e sábio, oferece um chá e só explica o que tem dentro depois que você bebe. A receita para passar daqui é responder em inglês.' },
    curiosity: {
      pt: 'A Dominica tem tantos rios que o povo diz que há um para cada dia do ano. No interior da ilha fica o Boiling Lake, um lago de água fervente aquecido por um vulcão.',
      en: 'Dominica has so many rivers that people say there is one for every day of the year. In the middle of the island is the Boiling Lake, a lake of boiling water heated by a volcano.',
    },
  },
  'uk:a1:09': {
    boss: { name: 'Barnabé, o macaco da alfândega', icon: '🐒', about: 'Ladrão elegante, olha para você como um fiscal olha para uma mala. Quem erra a resposta fica sem a banana e, às vezes, sem o chapéu.' },
    curiosity: {
      pt: 'São Cristóvão e Névis é o menor país das Américas. Os macacos-verdes da ilha vieram da África com os franceses, no século XVII, e há quem diga que hoje são mais numerosos do que as pessoas.',
      en: 'Saint Kitts and Nevis is the smallest country in the Americas. The island’s green monkeys came from Africa with the French in the 17th century, and some say there are now more monkeys than people.',
    },
  },
  'uk:a1:10': {
    boss: { name: 'Miss Pearl, guia da cachoeira', icon: '💦', about: 'Mandona e irônica, já tirou mil turistas confiantes da mesma piscina e decidiu que você é o próximo. Só sobe a cachoeira quem responde certo.' },
    curiosity: {
      pt: 'A cachoeira Dunn’s River desce em degraus por cerca de 180 metros e termina na praia. Os visitantes sobem por dentro da água, de mãos dadas, numa longa fila com um guia.',
      en: 'Dunn’s River Falls comes down in steps for about 180 metres and ends on the beach. Visitors climb up through the water, holding hands, in a long line with a guide.',
    },
  },
  'uk:a1:11': {
    boss: { name: 'Mister Prescott, do cofre do banco', icon: '🔐', about: 'Frio e impecável, tem um sorriso educado que nunca chega aos olhos. A sua conta, o seu sotaque e os seus sapatos já foram anotados.' },
    curiosity: {
      pt: 'As Ilhas Cayman têm mais empresas registradas do que moradores. Perto dali, em Stingray City, dá para ficar de pé num banco de areia no meio do mar, cercado de arraias.',
      en: 'The Cayman Islands have more registered companies than residents. Nearby, at Stingray City, you can stand on a sandbank in the middle of the sea, surrounded by stingrays.',
    },
  },
  'uk:a1:12': {
    boss: { name: 'Capitã Delphine, do porto', icon: '⚓', about: 'De tapa-olho e poucas palavras, ela não tem medo de tempestade. O que preocupa é a sua gramática. O navio só sai com o inglês em dia.' },
    curiosity: {
      pt: 'As Bahamas têm mais de 700 ilhas, e só cerca de 30 são habitadas. Nassau foi um famoso ninho de piratas no começo do século XVIII, com o Barba Negra entre eles.',
      en: 'The Bahamas have more than 700 islands, and people live on only about 30 of them. Nassau was a famous home for pirates in the early 18th century, Blackbeard among them.',
    },
  },
  'uk:a2:01': {
    boss: { name: 'A Dama de Pedra', icon: '👻', about: 'O fantasma da lenda atravessa a mesma parede há séculos e está morrendo de tédio. Ela espera que você, pelo menos, diga algo interessante. Em inglês.' },
    curiosity: {
      pt: 'Xunantunich quer dizer “dama de pedra” em maia. Desde 1892, há quem conte que viu uma mulher de branco subir a pirâmide e sumir na parede. Por muitos anos, só se chegava às ruínas cruzando o rio numa balsa movida à manivela.',
      en: 'Xunantunich means “stone woman” in Maya. Since 1892, some people have said they saw a woman in white climb the pyramid and disappear into the wall. For many years, the way to the ruins was across the river on a ferry moved by hand.',
    },
  },
  'uk:a2:02': {
    boss: { name: 'Marcus, o mergulhador do abismo', icon: '🤿', about: 'Destemido e calado, ele aponta para a água escura como se a parte interessante da conversa estivesse lá embaixo. Você responde, ele decide se mergulha.' },
    curiosity: {
      pt: 'O Grande Buraco Azul tem cerca de 300 metros de largura e mais de 120 de profundidade. Era uma caverna seca na última era do gelo, quando o mar era mais baixo. Jacques Cousteau ficou famoso por explorá-lo em 1971.',
      en: 'The Great Blue Hole is about 300 metres wide and more than 120 metres deep. It was a dry cave in the last ice age, when the sea was lower. Jacques Cousteau explored it in 1971 and made it famous.',
    },
  },
  'uk:a2:03': {
    boss: { name: 'Pregoeiro Horace, do pelourinho', icon: '🔔', about: 'Pomposo e barulhento, anuncia as notícias na praça com um sino na mão. O seu próximo erro será anunciado para a cidade inteira.' },
    curiosity: {
      pt: 'St. George’s, de 1612, é a cidade inglesa mais antiga do Novo Mundo habitada sem interrupção. Os telhados brancos em degraus das Bermudas recolhem a água da chuva para as casas.',
      en: 'St. George’s, from 1612, is the oldest English town in the New World where people have always lived. Bermuda’s white stepped roofs collect rainwater for the houses.',
    },
  },
  'uk:a2:04': {
    boss: { name: 'Tevita, o surfista da onda gigante', icon: '🏄', about: 'Tem 17 anos, muita calma e mais ainda de confiança. A maior onda do ano foi hoje de manhã, e claro que você perdeu. A prova, não vai perder.' },
    curiosity: {
      pt: 'O filme Náufrago, com Tom Hanks, foi gravado em Monuriki, uma ilha das Mamanucas onde ninguém mora. Perto dali quebra a Cloudbreak, uma das ondas mais famosas do surfe.',
      en: 'The film Cast Away, with Tom Hanks, was made on Monuriki, one of the Mamanuca Islands, where nobody lives. Nearby is Cloudbreak, one of the most famous waves in surfing.',
    },
  },
  'uk:a2:05': {
    boss: { name: 'Beatrix, a condutora do bondinho', icon: '🚋', about: 'Surda, expressiva e impaciente, ela pergunta com as mãos e com a cara toda por que você ainda não embarcou. O bondinho só sobe com a resposta certa.' },
    curiosity: {
      pt: 'Wellington é a capital mais ao sul do mundo entre os países independentes. O bondinho vermelho sobe o morro desde 1902, e a língua de sinais neozelandesa é uma das línguas oficiais do país.',
      en: 'Wellington is the southernmost capital of any independent country. The red cable car has climbed the hill since 1902, and New Zealand Sign Language is one of the country’s official languages.',
    },
  },
  'uk:a2:06': {
    boss: { name: 'Astrônoma Hinemoa, do observatório', icon: '🔭', about: 'Serena e exigente. As estrelas esperaram milhares de anos: ela também pode esperar até você dar a resposta certa.' },
    curiosity: {
      pt: 'O Lago Tekapo fica numa das maiores reservas de céu escuro do mundo, criada em 2012. As luzes da cidade são fracas e apontam para baixo, para não apagar as estrelas.',
      en: 'Lake Tekapo is in one of the largest dark sky reserves in the world, created in 2012. The lights in the town are weak and point down, so that they don’t hide the stars.',
    },
  },
  'uk:a2:07': {
    boss: { name: 'Angus, o instrutor de bungee', icon: '🪢', about: 'Provocador e elétrico, ele jura que é seguro, e o jeito como ele jura não ajuda nada. Responda certo antes de chegar à beirada.' },
    curiosity: {
      pt: 'O primeiro bungee jump comercial do mundo abriu perto de Queenstown em 1988, na ponte Kawarau. No lago, o vapor TSS Earnslaw navega desde 1912 e ainda queima carvão.',
      en: 'The first commercial bungee jump in the world opened near Queenstown in 1988, on the Kawarau Bridge. On the lake, the steamship TSS Earnslaw has sailed since 1912 and still burns coal.',
    },
  },
  'uk:a2:08': {
    boss: { name: 'Dona Rangi, a guarda dos pinguins', icon: '🐧', about: 'Rabugenta de bom coração, segura o pinguim com todo o cuidado e briga com você ao mesmo tempo. Você está do lado errado da trilha. De novo.' },
    curiosity: {
      pt: 'Milford Sound é um dos lugares habitados mais chuvosos do mundo: são mais de 6 metros de chuva por ano. Quando chove forte, centenas de cachoeiras aparecem nos paredões.',
      en: 'Milford Sound is one of the wettest inhabited places in the world, with more than 6 metres of rain a year. When it rains hard, hundreds of waterfalls appear on the cliffs.',
    },
  },
  'uk:a2:09': {
    boss: { name: 'Inspetora Matilda, do metrô', icon: '🚇', about: 'Seca e apressada, tem o olho num relógio invisível. O próximo trem sai em um minuto, e ela adoraria ver você perder. Responda rápido.' },
    curiosity: {
      pt: 'A ponte da baía de Sydney foi inaugurada em 1932, e os moradores a chamam de The Coathanger, o cabide. Dá para subir a pé até o alto do arco, com guia e cinto de segurança.',
      en: 'The Sydney Harbour Bridge opened in 1932, and local people call it The Coathanger. You can walk to the top of the arch with a guide and a safety belt.',
    },
  },
  'uk:a2:10': {
    boss: { name: 'Professor Tran, do café do beco', icon: '☕', about: 'Perfeccionista do café. Você pediu açúcar, e ele ainda está decidindo se perdoa. Um bom inglês ajuda a esquecer o assunto.' },
    curiosity: {
      pt: 'Melbourne tem a maior rede de bondes do mundo, com cerca de 250 quilômetros de trilhos. No centro, o bonde é de graça.',
      en: 'Melbourne has the largest tram network in the world, with about 250 kilometres of track. In the city centre, the tram is free.',
    },
  },
  'uk:a2:11': {
    boss: { name: 'Maquinista Clancy, da reta sem fim', icon: '🚂', about: 'Solitário e contador de histórias. Você é a primeira plateia em nove dias, e a história da ovelha é bem comprida. As perguntas também.' },
    curiosity: {
      pt: 'Na planície de Nullarbor fica a reta de ferrovia mais longa do mundo: 478 quilômetros sem uma curva. O nome vem do latim e quer dizer “nenhuma árvore”.',
      en: 'The Nullarbor Plain has the longest straight railway in the world: 478 kilometres without a bend. Its name comes from Latin and means “no tree”.',
    },
  },
  'uk:a2:12': {
    boss: { name: 'Jarrah, o domador de crocodilos', icon: '🐊', about: 'Nada abala este sujeito. O maior dos crocodilos está bem atrás de você, e ele vai avisar assim que terminar a pergunta.' },
    curiosity: {
      pt: 'Darwin ganhou o nome do cientista Charles Darwin, mas ele nunca esteve lá: em 1839, os marinheiros do navio Beagle, onde ele tinha viajado antes, homenagearam o antigo colega.',
      en: 'Darwin is named after the scientist Charles Darwin, but he never went there: in 1839, the sailors of the Beagle, the ship he had travelled on before, chose the name for their old friend.',
    },
  },
  'uk:b1:01': {
    boss: { name: 'Tita Baby, da barraca de halo-halo', icon: '🍧', about: 'Dramática e generosa, ela jura que o vulcão explode a qualquer momento. Por isso, primeiro a sobremesa, depois a prova.' },
    curiosity: {
      pt: 'Em 1814, uma erupção do Mayon cobriu a cidade de Cagsawa. O que mais se vê dela hoje é a torre da igreja, de pé no meio do campo.',
      en: 'In 1814, an eruption of Mayon covered the town of Cagsawa. Most of what you can see today is the bell tower of the church, still standing in a field.',
    },
  },
  'uk:b1:02': {
    boss: { name: 'Junjun, o barqueiro', icon: '🛶', about: 'Onze anos e já sabe negociar. O preço do passeio acaba de subir, porque ele ouviu o seu último erro.' },
    curiosity: {
      pt: 'As lagoas e grutas de El Nido ficam na ilha de Palawan, dentro de paredões de calcário que podem ter mais de 200 milhões de anos.',
      en: 'The lagoons and caves of El Nido are on the island of Palawan, inside limestone cliffs that may be more than 200 million years old.',
    },
  },
  'uk:b1:03': {
    boss: { name: 'Madame Lau, do mahjong da meia-noite', icon: '🀄', about: 'Setenta e sete anos e nenhuma expressão no rosto. Só a sobrancelha dela sobe um milímetro quando você erra. É o sinal de que ela já ganhou.' },
    curiosity: {
      pt: 'Os bondes de dois andares de Hong Kong circulam desde o começo do século XX. O apelido deles é “ding ding”, por causa do som do sino.',
      en: 'The double-decker trams of Hong Kong have been running since the early 1900s. Their nickname is “ding ding”, after the sound of their bell.',
    },
  },
  'uk:b1:04': {
    boss: { name: 'Engenheiro Farid, do porto automático', icon: '🦾', about: 'Calculista, ele controla navios sem sair da cadeira. Sabe exatamente em quantos segundos você vai errar.' },
    curiosity: {
      pt: 'O nome Singapura vem do malaio Singapura, “cidade do leão”. O curioso é que, até onde se sabe, nunca houve leões selvagens na ilha.',
      en: 'The name Singapore comes from the Malay word Singapura, “lion city”. The funny thing is that, as far as we know, there were never any wild lions on the island.',
    },
  },
  'uk:b1:05': {
    boss: { name: 'Doutora Lakshmi, do controle da missão', icon: '🚀', about: 'Pousou uma nave na Lua e não tem paciência nenhuma para tempo verbal errado. O seu inglês deveria ser mais fácil do que isso.' },
    curiosity: {
      pt: 'Em 2023, a missão indiana Chandrayaan-3 foi a primeira a pousar perto do polo sul da Lua. O controle da missão fica aqui, em Bengaluru.',
      en: 'In 2023, the Indian mission Chandrayaan-3 was the first to land near the south pole of the Moon. Its control centre is here, in Bengaluru.',
    },
  },
  'uk:b1:06': {
    boss: { name: 'Arjun, o menino do elefante', icon: '🐘', about: 'Nove anos, orgulhoso e muito teimoso. Só deixa você passar quando a frase sai perfeita. O elefante concorda com ele.' },
    curiosity: {
      pt: 'Num dos templos de Hampi, há colunas de pedra que soam como instrumentos musicais quando alguém bate nelas. Hoje é proibido tocar, para não estragar.',
      en: 'One of the temples in Hampi has stone pillars that sound like musical instruments when you tap them. Today, nobody is allowed to touch them, to keep them safe.',
    },
  },
  'uk:b1:07': {
    boss: { name: 'Rani Kapadia, a diretora de Bollywood', icon: '🎬', about: 'Perfeccionista e fabulosa. Manda você repetir a mesma frase quarenta vezes, até sair com brilho e com o tempo verbal certo.' },
    curiosity: {
      pt: 'A palavra Bollywood junta o B de Bombay, o nome antigo de Mumbai, com Hollywood. A Índia faz mais filmes por ano do que qualquer outro país.',
      en: 'The word Bollywood joins the B of Bombay, the old name of Mumbai, to Bollywood. India makes more films every year than any other country.',
    },
  },
  'uk:b1:08': {
    boss: { name: 'Coronel Bhatia, guia aposentado', icon: '🪖', about: 'Pontual e teatral, ele marcha pela cidade com um guarda-chuva. Um único erro de gramática faz tremer o bigode inteiro.' },
    curiosity: {
      pt: 'Em 1911, os britânicos decidiram mudar a capital da Índia de Calcutá para Délhi, e construíram uma cidade nova ao lado da antiga. Nova Délhi foi inaugurada em 1931.',
      en: 'In 1911, the British decided to move the capital of India from Calcutta to Delhi, and they built a new city next to the old one. New Delhi was opened in 1931.',
    },
  },
  'uk:b1:09': {
    boss: { name: 'Iogue Ananda, do silêncio', icon: '🧘', about: 'Fez voto de silêncio e cumpre quase o dia inteiro. Os comentários irônicos ficam por conta da única sobrancelha que se mexe.' },
    curiosity: {
      pt: 'Em 1968, os Beatles passaram semanas num retiro em Rishikesh e escreveram dezenas de músicas aqui, muitas do Álbum Branco. As ruínas do lugar hoje recebem visitas.',
      en: 'In 1968, the Beatles spent weeks at a retreat in Rishikesh and wrote dozens of songs here, many of them for the White Album. Today, visitors can walk around the ruins of the place.',
    },
  },
  'uk:b1:10': {
    boss: { name: 'Wanjiru, a guia do gelo', icon: '🧗', about: 'Sobe ao topo sem ficar ofegante. Sorri pouco, mas acena com a cabeça quando você acerta, e isso vale mais que um troféu.' },
    curiosity: {
      pt: 'O pico mais alto do Monte Quênia tem 5.199 metros e fica a poucos quilômetros da linha do Equador. As geleiras dele estão encolhendo depressa.',
      en: 'The highest peak of Mount Kenya is 5,199 metres high and stands only a few kilometres from the Equator. Its glaciers are shrinking fast.',
    },
  },
  'uk:b1:11': {
    boss: { name: 'Mzee Otieno, o livreiro do mercado', icon: '📚', about: 'O maior contador de histórias exageradas do Quênia. Jura que leu todos os livros da banca. Duas vezes. Um deles, escrito por ele.' },
    curiosity: {
      pt: 'Nairóbi é uma das poucas capitais com um parque nacional dentro da cidade: lá, dá para ver girafas e leões com os prédios ao fundo.',
      en: 'Nairobi is one of the few capitals with a national park inside the city: there, you can see giraffes and lions with tall buildings behind them.',
    },
  },
  'uk:b1:12': {
    boss: { name: 'Greta, a caçadora de naufrágios', icon: '🧭', about: 'Aventureira e sinistra. Conta histórias de fantasma e para bem na melhor parte, só para ver se você faz a pergunta certa.' },
    curiosity: {
      pt: 'Em 2008, funcionários de uma mina acharam na areia da Namíbia um navio português do século XVI, com mais de duas mil moedas de ouro. Acredita-se que seja o Bom Jesus, que sumiu em 1533.',
      en: 'In 2008, mine workers found a Portuguese ship from the 1500s in the sand of Namibia, with more than two thousand gold coins. It is believed to be the Bom Jesus, which disappeared in 1533.',
    },
  },
  'uk:b1:13': {
    boss: { name: 'Tio Hendrik, da duna mais alta', icon: '🏜️', about: 'Setenta e um anos subindo a mesma duna. Ele ri tanto dos seus erros que escorrega na areia, e depois ajuda você a acertar.' },
    curiosity: {
      pt: 'As árvores de Deadvlei morreram há centenas de anos, quando as dunas cortaram a água. O ar é tão seco que elas não apodrecem: continuam de pé, pretas.',
      en: 'The trees of Deadvlei died hundreds of years ago, when the dunes cut off the water. The air is so dry that they do not rot: they are still standing, black.',
    },
  },
  'uk:b1:14': {
    boss: { name: 'Geóloga Maren, das camadas de pedra', icon: '🔨', about: 'Nerd assumida, fala com pedras e se emociona. Trata cada camada como um parente de muitos milhões de anos e quer um “uau” sincero.' },
    curiosity: {
      pt: 'O Cânion do Rio Fish tem cerca de 160 quilômetros de comprimento e mais de 500 metros de profundidade. A trilha pelo fundo leva uns cinco dias e fecha no verão, por causa do calor.',
      en: 'The Fish River Canyon is about 160 kilometres long and more than 500 metres deep. The trail along the bottom takes about five days, and it closes in summer because of the heat.',
    },
  },
  'uk:b1:15': {
    boss: { name: 'Oom Sipho, do barco para a ilha', icon: '⛴️', about: 'Voz calma, sorriso lento e a conversa mais séria da viagem. Pede só uma coisa: que você escolha bem as palavras.' },
    curiosity: {
      pt: 'Nelson Mandela passou 18 dos seus 27 anos de prisão em Robben Island. Hoje a ilha é um museu, e muitos guias foram presos políticos ali.',
      en: 'Nelson Mandela spent 18 of his 27 years in prison on Robben Island. Today the island is a museum, and many of its guides were political prisoners there.',
    },
  },
  'uk:b1:16': {
    boss: { name: 'Almirante Pipoca, a pinguim da base', icon: '🐧', about: 'A menor almirante do mundo, com vaidade de gigante. Exige continência antes de cada resposta, e ouve muito bem os seus erros.' },
    curiosity: {
      pt: 'Em Simon’s Town viveu Just Nuisance, um dogue alemão enorme que gostava de andar de trem com os marinheiros. Em 1939, ele foi alistado na Marinha Real, e até hoje tem uma estátua na praça.',
      en: 'Simon’s Town was the home of Just Nuisance, a huge Great Dane who loved to take the train with the sailors. In 1939, he joined the Royal Navy, and he still has a statue in the square.',
    },
  },
  'uk:b1:17': {
    boss: { name: 'Zanele, a motociclista da serra', icon: '🏍️', about: 'Rebelde e veloz, com um sorriso torto. Dá trinta segundos de vantagem para você, e diz que não vai adiantar nada.' },
    curiosity: {
      pt: 'Na ponte de Bloukrans, na Rota Jardim, as pessoas saltam de bungee jump de 216 metros de altura. É um dos saltos de ponte mais altos do mundo.',
      en: 'At Bloukrans Bridge, on the Garden Route, people bungee jump from a height of 216 metres. It is one of the highest bridge jumps in the world.',
    },
  },
  'uk:b1:18': {
    boss: { name: 'Enfermeira Nomvula, do hospital do cerco', icon: '🩺', about: 'Firme e corajosa, com um olhar que não desvia. Esta cidade resistiu por quatro meses; você consegue resistir a mais cinco perguntas.' },
    curiosity: {
      pt: 'Ladysmith é a terra do Ladysmith Black Mambazo, o coral que cantou com Paul Simon e ganhou vários prêmios Grammy. O nome mistura a cidade, a cor dos bois mais fortes e a palavra zulu para machado.',
      en: 'Ladysmith is the home of Ladysmith Black Mambazo, the choir that sang with Paul Simon and won several Grammy awards. The name mixes the town, the colour of the strongest oxen and the Zulu word for axe.',
    },
  },
  'uk:b1:19': {
    boss: { name: 'Vovó Thandi, do coral da rua', icon: '🎶', about: 'Doce, firme e cheia de memória. Ela cantou quando era proibido, então não vai deixar você falar para dentro.' },
    curiosity: {
      pt: 'Na rua Vilakazi, em Soweto, moraram duas pessoas que ganharam o Nobel da Paz: Nelson Mandela e Desmond Tutu.',
      en: 'Two winners of the Nobel Peace Prize lived on Vilakazi Street, in Soweto: Nelson Mandela and Desmond Tutu.',
    },
  },
  'uk:b1:20': {
    boss: { name: 'Senhor Vusi, o crupiê do palácio', icon: '🎰', about: 'Elegante, de pálpebras baixas e sorriso de um lado só. A casa sempre vence e hoje, por acaso, a casa é ele.' },
    curiosity: {
      pt: 'Sun City tem uma praia com ondas de verdade e areia branca, a centenas de quilômetros do mar. As ondas são feitas por máquinas.',
      en: 'Sun City has a beach with real waves and white sand, hundreds of kilometres from the sea. Machines make the waves.',
    },
  },
  'uk:b1:21': {
    boss: { name: 'Ntate Thabo, o cavaleiro do cobertor', icon: '🐎', about: 'Fala pouco e olha firme por baixo do chapéu. O pônei acha que você fala demais, e ele concorda.' },
    curiosity: {
      pt: 'Lesoto é o único país do mundo que fica inteiro acima de mil metros de altitude. E ele está todo cercado por um país só, a África do Sul.',
      en: 'Lesotho is the only country in the world that is entirely above one thousand metres. And it is completely surrounded by a single country, South Africa.',
    },
  },
  'uk:b1:22': {
    boss: { name: 'Femi Trovão, do afrobeat', icon: '🎷', about: 'Líder de banda, queixo erguido e sorriso orgulhoso. A música dele dura trinta e um minutos, e sentar é proibido.' },
    curiosity: {
      pt: 'No centro de Lagos existe um bairro brasileiro. Ele foi criado no século 19 por africanos libertos que voltaram do Brasil e construíram casas como as da Bahia.',
      en: 'In the centre of Lagos there is a Brazilian Quarter. Freed Africans who came back from Brazil built it in the 1800s, with houses like the ones in Bahia.',
    },
  },
  'uk:b1:23': {
    boss: { name: 'Anansi, a aranha das histórias', icon: '🕷️', about: 'Trapaceira brilhante, com oito pernas e um sorriso comprido. O pote dela guarda todas as histórias do mundo, e ela aposta que você não ganha nenhuma.' },
    curiosity: {
      pt: 'Em Acra, há caixões feitos sob medida em forma de peixe, avião, sapato ou garrafa. Cada um conta o que a pessoa foi ou amou na vida.',
      en: 'In Accra, some coffins are made in the shape of a fish, a plane, a shoe or a bottle. Each one tells what the person was or loved in life.',
    },
  },
  'uk:b1:24': {
    boss: { name: 'Rosina, a faz-tudo da vila de mentira', icon: '🔨', about: 'Mentirosa encantadora, de olhos inocentes. Diz que construiu a vila inteira sozinha, na terça passada, e quase não tem provas.' },
    curiosity: {
      pt: 'A Popeye Village foi construída para o filme Popeye, de 1980, com Robin Williams. Como Malta tem poucas árvores, a madeira veio da Holanda e do Canadá.',
      en: 'Popeye Village was built for the 1980 film Popeye, with Robin Williams. Malta has few trees, so the wood came from the Netherlands and Canada.',
    },
  },
  'uk:b1:25': {
    boss: { name: 'Salvu, o eremita da torre', icon: '🗼', about: 'Antissocial, com um olho que treme e o queixo para a frente. Três mil pessoas vieram hoje, e foi você que resolveu falar com ele.' },
    curiosity: {
      pt: 'A torre de Comino foi construída em 1618 contra os piratas. No cinema, ela já virou a prisão do filme O Conde de Monte Cristo, de 2002.',
      en: 'The tower on Comino was built in 1618 as a defence against pirates. In the cinema, it was the prison in the 2002 film The Count of Monte Cristo.',
    },
  },
  'uk:b1:26': {
    boss: { name: 'Sargento Pereira, da fronteira do rochedo', icon: '🛃', about: 'Desconfiado em dois idiomas, com uma sobrancelha para cima e a outra para baixo. O macaco já aprovou você; ele, ainda não.' },
    curiosity: {
      pt: 'A pista do aeroporto de Gibraltar atravessa a principal avenida da cidade. Por muitos anos, carros e pedestres paravam no sinal vermelho para o avião passar.',
      en: 'The runway of Gibraltar airport crosses the main road into the city. For many years, cars and people stopped at a red light to let the planes pass.',
    },
  },
  'uk:b2:01': {
    boss: { name: 'Nora Keane, a guardiã das cartas', icon: '✉️', about: 'Saudosa e perspicaz. Guarda as cartas de quem partiu deste cais e sabe, só de olhar, quem vai mesmo escrever para casa.' },
    curiosity: {
      pt: 'Annie Moore, uma jovem de Cork, embarcou em Cobh e foi a primeira imigrante registrada em Ellis Island, em 1º de janeiro de 1892. Uma estátua no porto mostra Annie com os dois irmãos mais novos.',
      en: 'Annie Moore, a young woman from Cork, left from Cobh and was the first immigrant registered at Ellis Island, on 1 January 1892. A statue at the harbour shows her with her two younger brothers.',
    },
  },
  'uk:b2:02': {
    boss: { name: 'Cormac, o guia que não olha para baixo', icon: '🧶', about: 'Medroso e tagarela. Trabalha há nove anos na beira do penhasco e nunca olhou para baixo. Para disfarçar, fala sem parar.' },
    curiosity: {
      pt: 'No ponto mais alto, as Falésias de Moher têm 214 metros. A Torre de O’Brien, lá em cima, foi construída em 1835, já naquela época para os turistas verem a vista.',
      en: 'At their highest point, the Cliffs of Moher are 214 metres high. O’Brien’s Tower, at the top, was built in 1835, already for tourists who came to see the view.',
    },
  },
  'uk:b2:03': {
    boss: { name: 'Deirdre, do pub da ponte', icon: '🍺', about: 'Rapidíssima na provocação. A resposta dela fica pronta antes de você abrir a boca, e ela ainda serve o copo sem derramar.' },
    curiosity: {
      pt: 'Em Dublin, Arthur Guinness assinou em 1759 um contrato de aluguel de nove mil anos para a sua cervejaria, por 45 libras ao ano.',
      en: 'In Dublin, in 1759, Arthur Guinness signed a nine-thousand-year lease for his brewery, for 45 pounds a year.',
    },
  },
  'uk:b2:04': {
    boss: { name: 'Finlo, o mecânico da corrida', icon: '🔧', about: 'Impaciente e talentoso. Escuta você falar como quem escuta um motor com barulho estranho, e acha o defeito na segunda frase.' },
    curiosity: {
      pt: 'A Ilha de Man não faz parte do Reino Unido: tem parlamento próprio, o Tynwald, que existe há mais de mil anos. A bandeira mostra três pernas de armadura correndo em círculo.',
      en: 'The Isle of Man is not part of the United Kingdom: it has its own parliament, Tynwald, which is more than a thousand years old. Its flag shows three legs in armour running in a circle.',
    },
  },
  'uk:b2:05': {
    boss: { name: 'Finn, o neto do gigante', icon: '🪨', about: 'Seguríssimo de si. O avô construiu tudo isto, o avô era um gigante, e a próxima pergunta, por favor.' },
    curiosity: {
      pt: 'A Calçada dos Gigantes tem cerca de 40 mil colunas de basalto, formadas por lava que esfriou há uns 60 milhões de anos. Na lenda, o gigante Finn McCool fez o caminho para ir brigar com um gigante escocês.',
      en: 'The Giant’s Causeway has about 40,000 basalt columns, made by lava that cooled about 60 million years ago. In the legend, the giant Finn McCool built the path to go and fight a Scottish giant.',
    },
  },
  'uk:b2:06': {
    boss: { name: 'Isla MacRae, do resgate da montanha', icon: '⛑️', about: 'Heroína cansada. Já carregou gente mais forte que você montanha abaixo e se lembra de cada desculpa.' },
    curiosity: {
      pt: 'O Ben Nevis tem 1.345 metros e é a montanha mais alta do Reino Unido. O topo fica dentro das nuvens na maior parte dos dias do ano.',
      en: 'Ben Nevis is 1,345 metres high, the highest mountain in the United Kingdom. Its top is inside the clouds on most days of the year.',
    },
  },
  'uk:b2:07': {
    boss: { name: 'Mairi, a capitã das baleias', icon: '🐋', about: 'Protetora e cortante. As baleias são bem-vindas aqui. Sobre os turistas, ela ainda não decidiu.' },
    curiosity: {
      pt: 'Desde 1995, uma ponte liga a ilha de Skye ao resto da Escócia. No começo havia pedágio, e os moradores protestaram durante anos, até ele acabar em 2004.',
      en: 'Since 1995, a bridge has joined the Isle of Skye to the rest of Scotland. At first, people had to pay to cross, and the islanders protested for years, until the charge ended in 2004.',
    },
  },
  'uk:b2:08': {
    boss: { name: 'Tormod, o último tecelão', icon: '🧵', about: 'Solitário e de poucas palavras. O vizinho mais próximo mora a onze quilômetros, e ele acha isso um pouco perto demais.' },
    curiosity: {
      pt: 'O tecido Harris Tweed é protegido por lei: só leva esse nome se for tecido à mão, na casa do tecelão, nas ilhas Hébridas Exteriores, como Lewis e Harris.',
      en: 'Harris Tweed is protected by law: a cloth can only have this name if it is woven by hand, at the weaver’s home, in the Outer Hebrides, islands such as Lewis and Harris.',
    },
  },
  'uk:b2:09': {
    boss: { name: 'Jarl Magnus, do festival do fogo', icon: '🔥', about: 'Festeiro e teatral. É assustador até as seis da tarde; depois tira o capacete e vai para casa consertar a geladeira.' },
    curiosity: {
      pt: 'No Up Helly Aa, na última terça-feira de janeiro, centenas de pessoas marcham com tochas por Lerwick e queimam um barco viking de madeira. As ilhas foram da Noruega até o século XV.',
      en: 'At Up Helly Aa, on the last Tuesday of January, hundreds of people march through Lerwick with torches and burn a wooden Viking ship. The islands belonged to Norway until the fifteenth century.',
    },
  },
  'uk:b2:10': {
    boss: { name: 'Fear Liath, o gigante cinzento', icon: '👣', about: 'Lenda das montanhas, enorme e solitário. Parece bravo, mas carrega uma bússola que alguém perdeu e um chá quente para quem se perdeu.' },
    curiosity: {
      pt: 'Os Cairngorms têm o único rebanho de renas que vive solto no Reino Unido. Elas voltaram em 1952, trazidas da Suécia por um criador chamado Mikel Utsi.',
      en: 'The Cairngorms have the only free-ranging reindeer herd in the United Kingdom. They came back in 1952, brought from Sweden by a herder called Mikel Utsi.',
    },
  },
  'uk:b2:11': {
    boss: { name: 'Doutora Fiona Blackwood, do debate', icon: '🎙️', about: 'Mestra da retórica. Defende qualquer lado de qualquer questão e vai escolher o contrário do seu.' },
    curiosity: {
      pt: 'Todo mês de agosto, Edimburgo recebe o Fringe, o maior festival de artes do mundo. Ele começou em 1947, quando oito grupos de teatro apareceram sem convite.',
      en: 'Every August, Edinburgh hosts the Fringe, the largest arts festival in the world. It began in 1947, when eight theatre groups came without an invitation.',
    },
  },
  'uk:b2:12': {
    boss: { name: 'Lady Philippa, da casa de chá', icon: '☕', about: 'Elegante e passivo-agressiva. Você passou o creme antes da geleia. Que interessante.' },
    curiosity: {
      pt: 'Windermere é o maior lago da Inglaterra, com cerca de 17 quilômetros de comprimento. Beatrix Potter, a autora de Peter Rabbit, morou ali perto e deixou suas fazendas para o público.',
      en: 'Windermere is the largest lake in England, about 17 kilometres long. Beatrix Potter, who wrote Peter Rabbit, lived nearby and left her farms to the public.',
    },
  },
  'uk:b2:13': {
    boss: { name: 'Goody Alice, a neta das acusadas', icon: '🧹', about: 'Irônica e injustiçada. A família dela foi acusada com menos provas do que ela tem contra a sua ortografia.' },
    curiosity: {
      pt: 'Em 1612, Jennet Device, uma menina de uns nove anos, testemunhou contra a própria família no julgamento das bruxas de Pendle. Dez pessoas foram enforcadas.',
      en: 'In 1612, Jennet Device, a girl of about nine, spoke against her own family at the trial of the Pendle witches. Ten people were hanged.',
    },
  },
  'uk:b2:14': {
    boss: { name: 'Hilda, a arqueóloga viking', icon: '🪮', about: 'Suja de lama e entusiasmada. É só um pente, e ela consegue falar dele por seis horas.' },
    curiosity: {
      pt: 'Nos anos 1970, uma obra no centro de York revelou ruas inteiras da cidade viking, Jorvik: casas, sapatos, pentes e até um cocô fossilizado que hoje fica no museu.',
      en: 'In the 1970s, building work in the centre of York uncovered whole streets of the Viking city, Jorvik: houses, shoes, combs and even a fossil poo that is now in the museum.',
    },
  },
  'uk:b2:15': {
    boss: { name: 'Dona Doreen, da arquibancada', icon: '📣', about: 'Torcedora feroz. Foi casada quarenta anos com um torcedor do time rival, então nenhuma discussão a assusta.' },
    curiosity: {
      pt: 'Manchester teve a primeira ferrovia do mundo entre duas cidades feita só com locomotivas a vapor. Ela ligava a cidade a Liverpool e abriu em 1830.',
      en: 'Manchester had the first railway in the world between two cities that used only steam engines. It went to Liverpool and opened in 1830.',
    },
  },
  'uk:b2:16': {
    boss: { name: 'Eddie Marlowe, o último roadie', icon: '🎸', about: 'Exagerado e cheio de lábia. Quase entrou na banda mais famosa do mundo, e lá vem a história de novo.' },
    curiosity: {
      pt: 'Os Beatles tocaram quase 300 vezes no Cavern Club, em Liverpool, entre 1961 e 1963. O clube original foi demolido e reconstruído, em parte com os mesmos tijolos.',
      en: 'The Beatles played at the Cavern Club in Liverpool almost 300 times between 1961 and 1963. The original club was knocked down and rebuilt, partly with the same bricks.',
    },
  },
  'uk:b2:17': {
    boss: { name: 'Rhys, o intérprete do parlamento', icon: '🎧', about: 'Preciso e irônico. Ouviu o erro que você cometeu no corredor e pode repeti-lo em duas línguas.' },
    curiosity: {
      pt: 'O galês é uma das línguas mais antigas da Europa ainda faladas. Desde 2011, a lei o reconhece como língua oficial no País de Gales.',
      en: 'Welsh is one of the oldest languages in Europe that people still speak. Since 2011, the law has recognised it as an official language in Wales.',
    },
  },
  'uk:b2:18': {
    boss: { name: 'Jago Tregenza, o faroleiro', icon: '🗼', about: 'Mal-humorado e poeta em segredo. Escreveu um poema sobre você. Não é um elogio.' },
    curiosity: {
      pt: 'O farol de Godrevy, que se vê de St Ives, inspirou o romance "Ao farol", da escritora Virginia Woolf. Ela passava os verões da infância aqui.',
      en: 'Godrevy Lighthouse, which you can see from St Ives, inspired the novel "To the Lighthouse" by Virginia Woolf. She spent her childhood summers here.',
    },
  },
  'uk:b2:19': {
    boss: { name: 'Mordomo Pemberton', icon: '🤵', about: 'Impecável e gélido. A educação dele quer dizer o contrário do que parece.' },
    curiosity: {
      pt: 'As casas dos Cotswolds têm essa cor de mel por causa da pedra calcária da região. Muitas foram pagas com o dinheiro da lã, há mais de quinhentos anos.',
      en: 'The houses in the Cotswolds are the colour of honey because of the local limestone. Many were paid for with money from wool, more than five hundred years ago.',
    },
  },
  'uk:b2:20': {
    boss: { name: 'Nell Vance, a dona do canal', icon: '🎩', about: 'Calculista e elegante. Ela faz uma proposta, e a sua resposta tem um erro de gramática.' },
    curiosity: {
      pt: 'Birmingham gosta de dizer que tem mais quilômetros de canais que Veneza. Eles foram abertos no século 18 para levar carvão e ferro às fábricas.',
      en: 'Birmingham likes to say that it has more kilometres of canals than Venice. They were built in the 18th century to take coal and iron to the factories.',
    },
  },
  'uk:b2:21': {
    boss: { name: 'Pip Sullivan, a joqueizinha', icon: '🏇', about: 'Competitiva sem freio. Ela já ganhou de você, e você nem sabia que era uma corrida.' },
    curiosity: {
      pt: 'O rei Carlos II gostava tanto de Newmarket que participava das corridas. Ele ganhou uma prova aqui em 1671, montando o próprio cavalo.',
      en: 'King Charles II loved Newmarket so much that he rode in the races. He won a race here in 1671 on his own horse.',
    },
  },
  'uk:b2:22': {
    boss: { name: 'Reitora Ngozi Adeyemi', icon: '🎓', about: 'Brilhante e intimidadora. Fez uma pergunta muito simples. É por isso que você deve ter medo.' },
    curiosity: {
      pt: 'Ninguém sabe a data exata em que a Universidade de Oxford começou, mas já havia aulas aqui em 1096. Ela é mais antiga que o Império Asteca.',
      en: 'Nobody knows exactly when Oxford University began, but there was teaching here in 1096. It is older than the Aztec Empire.',
    },
  },
  'uk:b2:23': {
    boss: { name: 'Frei Osbert, o escrivão da Carta', icon: '📜', about: 'Grande fofoqueiro da história. Ele sabe o que o rei realmente disse na hora de assinar.' },
    curiosity: {
      pt: 'O rei João não assinou a Magna Carta, em 1215: ele mandou pôr nela o seu selo de cera. Quatro cópias daquele ano existem até hoje.',
      en: 'King John did not sign Magna Carta in 1215: his wax seal was put on it. Four copies from that year still exist today.',
    },
  },
  'uk:b2:24': {
    boss: { name: 'Baronesa Harcourt, a presidente da Câmara', icon: '🏛️', about: 'Autoritária e teatral. Está pedindo ordem na sala, e está adorando cada segundo.' },
    curiosity: {
      pt: 'Big Ben não é o nome da torre nem do relógio: é o apelido do sino grande que fica lá dentro. A torre se chama Elizabeth Tower.',
      en: 'Big Ben is not the name of the tower or the clock: it is the nickname of the big bell inside. The tower is called Elizabeth Tower.',
    },
  },
  'uk:b2:25': {
    boss: { name: 'Zed, o grafiteiro mascarado', icon: '🎨', about: 'Misterioso, nunca mostra o rosto. O mural atrás dele, por algum motivo, tem a sua cara.' },
    curiosity: {
      pt: 'A London Eye tem 32 cabines, uma para cada distrito de Londres. Mas a última tem o número 33: não existe cabine 13, por superstição.',
      en: 'The London Eye has 32 capsules, one for each London borough. But the last one is number 33: there is no number 13, because people think it is unlucky.',
    },
  },
  'uk:b2:26': {
    boss: { name: 'Sargento Reginald, o guarda aposentado', icon: '💂', about: 'Nostálgico e meio doidinho. Aposentou-se da guarda há trinta anos, mas ninguém teve coragem de contar para o chapelão.' },
    curiosity: {
      pt: 'O lago em frente ao Palácio de Buckingham tem pelicanos desde 1664. Os primeiros foram um presente do embaixador da Rússia ao rei Carlos II.',
      en: 'The lake in front of Buckingham Palace has had pelicans since 1664. The first ones were a present from the Russian ambassador to King Charles II.',
    },
  },
  'uk:b2:27': {
    boss: { name: 'Valentina Voss, a diva do musical', icon: '🎭', about: 'Dramática. Você chegou quatro segundos atrasado, e ela percebeu.' },
    curiosity: {
      pt: 'Na cúpula da Catedral de St Paul fica a Galeria dos Sussurros: quem cochicha encostado na parede é ouvido do outro lado, a mais de trinta metros.',
      en: 'Inside the dome of St Paul’s Cathedral is the Whispering Gallery: if you whisper against the wall, people can hear you on the other side, more than thirty metres away.',
    },
  },
  'uk:b2:28': {
    boss: { name: 'Sir Alistair Finch, do pregão', icon: '📉', about: 'Anti-herói das finanças. O seu vocabulário caiu três pontos, e ele está pensando em comprar tudo.' },
    curiosity: {
      pt: 'A City de Londres tem menos de três quilômetros quadrados, mas tem prefeito e polícia próprios. O prefeito, chamado Lord Mayor, existe desde 1189.',
      en: 'The City of London is smaller than three square kilometres, but it has its own mayor and its own police. There has been a Lord Mayor since 1189.',
    },
  },
  'uk:b2:29': {
    boss: { name: 'Monty, o guarda do metrô', icon: '🦺', about: 'Rigoroso e orgulhoso da estação. Fala tudo como se fosse um aviso de alto-falante, e já viu que você está do lado errado da escada rolante.' },
    curiosity: {
      pt: 'O "circus" de Piccadilly Circus não tem nada a ver com palhaços: vem do latim e quer dizer círculo. O primeiro anúncio luminoso foi ligado ali em 1904 e vendia comida para bebês.',
      en: 'The "circus" in Piccadilly Circus has nothing to do with clowns: it comes from Latin and means circle. The first electric advert was switched on there in 1904, for a baby food.',
    },
  },
  'uk:b2:30': {
    boss: { name: 'Nisha, a operadora da ponte', icon: '🌉', about: 'Filha de indianos e nascida em Londres, sarcástica e impassível, com a xícara lascada na mão. Ela levanta e abaixa a ponte da cadeira de rodas, e nenhum navio teve coragem de reclamar.' },
    curiosity: {
      pt: 'Em 1952, um ônibus de dois andares estava em cima da Tower Bridge quando ela começou a abrir. O motorista acelerou e pulou o vão. Ninguém se feriu com gravidade.',
      en: 'In 1952, a double-decker bus was on Tower Bridge when it began to open. The driver went faster and jumped the gap. Nobody was badly hurt.',
    },
  },
}
