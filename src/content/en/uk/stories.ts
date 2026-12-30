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
}
