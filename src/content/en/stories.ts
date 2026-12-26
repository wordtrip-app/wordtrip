// The story of each city: its boss (a fictional local character) and a curiosity about the place,
// in Portuguese and English. Shown on the boss screen and in the ⓘ of the city on the map.

import type { Cefr } from '../types.ts'

export interface CityStory {
  boss: {
    name: string
    /** Who the boss is and how they challenge the traveler, in Portuguese. */
    about: string
    icon: string
  }
  /** In Portuguese and in the language of the course. */
  curiosity: { pt: string; en?: string; es?: string; fr?: string; it?: string }
}

/** The officer of the customs (🛂 Aduana) that closes each leg, with the test of the whole leg. */
export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Fiscal Bento, da aduana', about: 'Confere o passaporte, a bagagem e todo o inglês que você aprendeu no Brasil antes de liberar a saída.' },
  A2: { name: 'Fiscal Lucía, da aduana do Panamá', about: 'Na saída da América do Sul, revira a mala e o caderno: quer ver todo o inglês do trecho antes de abrir a cancela para a América Central.' },
  B1: { name: 'Inspetor Dan, da imigração canadense', about: 'Depois da conversa na cabine, ele aplica a prova escrita: todo o inglês do trecho, da Costa Rica a Vancouver, antes de liberar o Canadá.' },
  B2: { name: 'Inspetora Grace, do porto de Nova York', about: 'Carimba o último visto da viagem. Antes, confere por escrito todo o inglês do trecho, do Alasca ao topo do Empire State.' },
}

/** 🏆 The Final Boss, after the B2 customs: the written test of the whole trip, in two rounds. */
export const FINAL_BOSS = {
  // Drawn as the SVG flag on screen (flag emojis don't render on Windows); the 🏆 is the trophy.
  icon: '🇺🇸',
  name: 'Tio Sam, dos Estados Unidos',
  about: 'O símbolo dos Estados Unidos aponta para você: "I want YOU!". Antes de entregar a Chave das Américas, ele confere todo o inglês da viagem, do Brasil a Nova York.',
}

export const STORIES: Record<string, CityStory> = {
  'en:a1:01': {
    boss: { name: 'Dona Neide, a vizinha curiosa', icon: '👵', about: 'Ela só deixa o motorhome sair da rua depois de ouvir tudo sobre a viagem. E quer ouvir em inglês!' },
    curiosity: {
      pt: 'O inglês e o português têm milhares de palavras parecidas, os chamados cognatos: hospital, animal, chocolate, problem, important… Você já sabe mais inglês do que imagina.',
      en: 'English and Portuguese share thousands of similar words, called cognates: hospital, animal, chocolate, problem, important… You already know more English than you think.',
    },
  },
  'en:a1:02': {
    boss: { name: 'Seu Jorge do Pastel', icon: '🥟', about: 'Feirante há 30 anos, ele desafia os fregueses na barraca de pastel com caldo de cana. Quem erra paga o pastel.' },
    curiosity: {
      pt: 'Aos domingos, a Avenida Paulista fecha para os carros e vira uma grande área de lazer, com música, bicicletas e artistas de rua.',
      en: 'On Sundays, Paulista Avenue closes to cars and becomes a big open space for people, with music, bikes and street artists.',
    },
  },
  'en:a1:03': {
    boss: { name: 'Zé do Pandeiro', icon: '🪘', about: 'Sambista das noites da Lapa. Cada resposta certa vale um compasso de samba; cada erro, uma batida fora do ritmo.' },
    curiosity: {
      pt: 'O Cristo Redentor foi inaugurado em 1931. Tem 30 metros de altura, mais 8 de pedestal, e foi eleito uma das Sete Maravilhas do Mundo Moderno em 2007.',
      en: 'Christ the Redeemer opened in 1931. It is 30 meters tall, plus an 8-meter base, and in 2007 it was named one of the New Seven Wonders of the World.',
    },
  },
  'en:a1:04': {
    boss: { name: 'Seu Tonico, o sineiro', icon: '🔔', about: 'Guarda as igrejas barrocas há décadas e toca o sino a cada resposta errada. Dizem que ele conhece todas as ladeiras da cidade.' },
    curiosity: {
      pt: 'Ouro Preto foi a capital de Minas Gerais até 1897 e, em 1980, virou o primeiro lugar do Brasil a ser Patrimônio Mundial da UNESCO.',
      en: 'Ouro Preto was the capital of Minas Gerais until 1897. In 1980, it became the first place in Brazil on the UNESCO World Heritage list.',
    },
  },
  'en:a1:05': {
    boss: { name: 'Mestra Dandara', icon: '🤸', about: 'Comanda a roda de capoeira no Pelourinho. O desafio acontece no ritmo do berimbau: quem hesita, sai da roda.' },
    curiosity: {
      pt: 'Salvador foi a primeira capital do Brasil, de 1549 a 1763. O Pelourinho, seu centro histórico, é Patrimônio Mundial da UNESCO.',
      en: 'Salvador was the first capital of Brazil, from 1549 to 1763. Pelourinho, its historic center, is a UNESCO World Heritage Site.',
    },
  },
  'en:a1:06': {
    boss: { name: 'Seu Raimundo, o pescador das lagoas', icon: '🎣', about: 'Ele só leva você de barco pelo rio Preguiças se acertar as perguntas. Conhece cada duna pelo nome.' },
    curiosity: {
      pt: 'Os Lençóis Maranhenses não são um deserto: chove muito no começo do ano, e é a água da chuva que forma as lagoas entre as dunas. A melhor época para ver as lagoas cheias vai de junho a setembro.',
      en: 'Lençóis Maranhenses is not a desert: it rains a lot at the start of the year, and the rain fills the lagoons between the dunes. The best time to see them full is from June to September.',
    },
  },
  'en:a1:07': {
    boss: { name: 'Capitã Iara, guarda do parque marinho', icon: '🐬', about: 'Protege os golfinhos e as tartarugas da ilha e só deixa mergulhar quem mostra que sabe as palavras.' },
    curiosity: {
      pt: 'A Baía do Sancho, em Fernando de Noronha, já foi eleita várias vezes a melhor praia do mundo. Para proteger a natureza, o número de visitantes na ilha é controlado.',
      en: 'Sancho Bay, in Fernando de Noronha, has been voted the best beach in the world many times. To protect nature, the number of visitors on the island is limited.',
    },
  },
  'en:a1:08': {
    boss: { name: 'O Boto-cor-de-rosa', icon: '🐬', about: 'Na lenda amazônica, ele vira um moço elegante de chapéu branco e aparece nas festas. Aqui, ele testa os visitantes antes de voltar para o rio.' },
    curiosity: {
      pt: 'O Teatro Amazonas foi inaugurado em 1896, no tempo da borracha, com materiais trazidos da Europa. Perto de Manaus, o rio Negro e o Solimões correm lado a lado sem se misturar: é o Encontro das Águas.',
      en: 'The Amazon Theatre opened in 1896, during the rubber boom, with materials brought from Europe. Near Manaus, the Negro and Solimões rivers run side by side without mixing: the Meeting of the Waters.',
    },
  },
  'en:a1:09': {
    boss: { name: 'Tião da Comitiva', icon: '🤠', about: 'Peão pantaneiro de poucas palavras e cara fechada, atravessa o gado pelos campos alagados. Você vai junto, mas só se responder certo no caminho.' },
    curiosity: {
      pt: 'O Pantanal é a maior planície alagável do mundo. O tuiuiú, uma ave de pescoço preto e vermelho, é o símbolo da região.',
      en: 'The Pantanal is the largest tropical wetland in the world. The jabiru, a bird with a black and red neck, is the symbol of the region.',
    },
  },
  'en:a1:10': {
    boss: { name: 'Kauã, guia de flutuação', icon: '🤿', about: 'Só libera o rio para quem souber as palavras. Ele diz que a água é tão clara que dá para ler os pensamentos dos peixes.' },
    curiosity: {
      pt: 'A água dos rios de Bonito é muito transparente porque o calcário do solo segura as partículas de terra. Dá para ver os peixes a vários metros de profundidade.',
      en: 'The rivers in Bonito are very clear because the limestone in the ground holds the dirt particles. You can see fish several meters deep.',
    },
  },
  'en:a1:11': {
    boss: { name: 'DJ Marola', icon: '🎧', about: 'O rei da balada da orla. O desafio é na pista: cada acerto aumenta o volume, cada erro arranha o disco.' },
    curiosity: {
      pt: 'Em 2021, a faixa de areia da praia central de Balneário Camboriú foi alargada de cerca de 25 para 70 metros, porque os prédios altos faziam sombra na praia à tarde.',
      en: 'In 2021, the main beach in Balneário Camboriú was widened from about 25 to 70 meters, because the tall buildings covered the sand with shade in the afternoon.',
    },
  },
  'en:a1:12': {
    boss: { name: 'Comandante Jaci, do barco das Cataratas', icon: '🚤', about: 'Pilota o barco que chega pertinho das quedas. Só leva quem responde em inglês no meio do barulho da água, e a última pergunta vem com banho de cachoeira.' },
    curiosity: {
      pt: 'As Cataratas do Iguaçu têm cerca de 275 quedas. A maior é a Garganta do Diabo. Foz do Iguaçu fica na Tríplice Fronteira, onde o Brasil encontra a Argentina e o Paraguai.',
      en: 'Iguazu Falls has about 275 waterfalls. The biggest one is the Devil’s Throat. Foz do Iguaçu is on the Triple Frontier, where Brazil meets Argentina and Paraguay.',
    },
  },
  'en:a2:01': {
    boss: { name: 'Don Carlitos', icon: '💃', about: 'Dançarino de tango em San Telmo. Cada pergunta é um passo da dança, e ele não perdoa quem pisa no pé.' },
    curiosity: {
      pt: 'O tango nasceu nos bairros do porto de Buenos Aires e Montevidéu no fim do século XIX. Em 2009, virou Patrimônio Cultural Imaterial da Humanidade.',
      en: 'Tango was born in the port neighborhoods of Buenos Aires and Montevideo at the end of the 19th century. In 2009, UNESCO added it to the list of Intangible Cultural Heritage.',
    },
  },
  'en:a2:02': {
    boss: { name: 'Mestre Hans, o chocolateiro', icon: '🍫', about: 'Dá um pedaço de chocolate para cada acerto. Para cada erro, ele come um na sua frente.' },
    curiosity: {
      pt: 'Bariloche cresceu com imigrantes alemães, suíços e austríacos. Com as montanhas, os lagos e o chocolate, ganhou o apelido de "Suíça argentina".',
      en: 'Bariloche grew with German, Swiss and Austrian immigrants. With its mountains, lakes and chocolate, it got the nickname "the Argentine Switzerland".',
    },
  },
  'en:a2:03': {
    boss: { name: 'Ramón, o gaúcho da estância', icon: '🐎', about: 'Desafia os viajantes perto da fogueira, com chimarrão na mão e o vento da Patagônia nas costas.' },
    curiosity: {
      pt: 'A geleira Perito Moreno tem uma parede de gelo de cerca de 60 metros acima da água. De tempos em tempos, blocos enormes se soltam e caem no lago com um estrondo.',
      en: 'The Perito Moreno Glacier has a wall of ice about 60 meters above the water. Now and then, huge blocks break off and fall into the lake with a loud crash.',
    },
  },
  'en:a2:04': {
    boss: { name: 'Dona Carmen das empanadas', icon: '🥟', about: 'Só vende empanada para quem pedir em inglês. E as dela são as melhores do Mercado Central.' },
    curiosity: {
      pt: 'O Chile tem cerca de 4.300 km de comprimento e, em média, só 180 km de largura. De Santiago, dá para ver a Cordilheira dos Andes logo ali.',
      en: 'Chile is about 4,300 km long but, on average, only 180 km wide. From Santiago, you can see the Andes mountains very close.',
    },
  },
  'en:a2:05': {
    boss: { name: 'Diego, o astrônomo', icon: '🔭', about: 'O desafio é de madrugada, olhando as estrelas. Para cada resposta certa, ele mostra uma constelação nova.' },
    curiosity: {
      pt: 'O Atacama é o deserto não polar mais seco do mundo. O céu limpo atrai alguns dos maiores observatórios do planeta, como o ALMA.',
      en: 'The Atacama is the driest non-polar desert in the world. Its clear sky brings some of the biggest observatories on the planet, like ALMA.',
    },
  },
  'en:a2:06': {
    boss: { name: 'Dom Evaristo, o mineiro de sal', icon: '⛏️', about: 'Corta blocos de sal há 40 anos. As perguntas dele são duras como o chão do salar.' },
    curiosity: {
      pt: 'O Salar de Uyuni é o maior deserto de sal do mundo, com cerca de 10.000 km². Na época das chuvas, uma camada fina de água transforma o salar num espelho gigante.',
      en: 'Salar de Uyuni is the largest salt flat in the world, about 10,000 km². In the rainy season, a thin layer of water turns it into a giant mirror.',
    },
  },
  'en:a2:07': {
    boss: { name: 'Amaru, guardião inca', icon: '🏔️', about: 'Protege a cidade sagrada e só deixa entrar quem prova que aprendeu. Amaru quer dizer "serpente" em quéchua.' },
    curiosity: {
      pt: 'Machu Picchu foi construída no século XV com pedras encaixadas sem argamassa, tão bem que nem uma lâmina passa entre elas. O mundo só conheceu a cidade em 1911.',
      en: 'Machu Picchu was built in the 15th century with stones that fit together without mortar, so well that not even a blade fits between them. The world only learned about it in 1911.',
    },
  },
  'en:a2:08': {
    boss: { name: 'Chef Rosa do ceviche', icon: '👩‍🍳', about: 'O desafio é na cozinha dela, que tem pavio curto: limão, peixe fresco, pimenta e perguntas rápidas como uma faca afiada.' },
    curiosity: {
      pt: 'Quase nunca chove em Lima, apesar da neblina frequente. O ceviche é tão importante que é patrimônio cultural do Peru e tem até um dia nacional.',
      en: 'It almost never rains in Lima, even with the frequent fog. Ceviche is so important that it is part of Peru’s cultural heritage and even has a national day.',
    },
  },
  'en:a2:09': {
    boss: { name: 'Vovó Tartaruga', icon: '🐢', about: 'Tem mais de 100 anos e já viu muito viajante passar. É lenta, mas não perdoa erro.' },
    curiosity: {
      pt: 'Charles Darwin visitou as Ilhas Galápagos em 1835, e o que viu ali ajudou a criar a teoria da evolução. As tartarugas gigantes das ilhas podem viver mais de 100 anos.',
      en: 'Charles Darwin visited the Galápagos Islands in 1835, and what he saw there helped him create the theory of evolution. The giant tortoises can live more than 100 years.',
    },
  },
  'en:a2:10': {
    boss: { name: 'Don Arturo, o silletero', icon: '💐', about: 'Carrega flores nas costas na Feira das Flores e perguntas na ponta da língua.' },
    curiosity: {
      pt: 'Medellín é chamada de "cidade da eterna primavera" por causa do clima ameno o ano todo. Na Comuna 13, escadas rolantes ao ar livre ajudaram a transformar o bairro.',
      en: 'Medellín is called "the city of eternal spring" because of its mild weather all year. In Comuna 13, outdoor escalators helped change the neighborhood.',
    },
  },
  'en:a2:11': {
    boss: { name: 'Doña Fátima, a palenquera', icon: '🍍', about: 'Com o vestido colorido e a bacia de frutas na cabeça, ela desafia os turistas nas ruas da cidade murada.' },
    curiosity: {
      pt: 'As muralhas de Cartagena têm cerca de 11 km e foram construídas para proteger a cidade dos ataques de piratas. As palenqueras vêm de San Basilio de Palenque, uma comunidade fundada por africanos que fugiram da escravidão.',
      en: 'The walls of Cartagena are about 11 km long and were built to protect the city from pirate attacks. The palenqueras come from San Basilio de Palenque, a community founded by Africans who escaped slavery.',
    },
  },
  'en:a2:12': {
    boss: { name: 'Capitã Marina, piloto do canal', icon: '⚓', about: 'Ela leva o motorhome pelas eclusas do canal, mas só se você responder em inglês enquanto a água sobe e desce.' },
    curiosity: {
      pt: 'No Canal do Panamá, os navios sobem cerca de 26 metros pelas eclusas até o Lago Gatún e depois descem do outro lado. O canal foi inaugurado em 1914 e liga o Atlântico ao Pacífico.',
      en: 'In the Panama Canal, ships go up about 26 meters through the locks to Gatún Lake and then down on the other side. The canal opened in 1914 and connects the Atlantic to the Pacific.',
    },
  },
  'en:b1:01': {
    boss: { name: 'Óscar, o guarda-parque', icon: '🧑🏽‍🌾', about: 'Guarda-parque do Arenal há 20 anos, ele leva os visitantes pela trilha do vulcão. Só deixa seguir viagem quem conversar com ele em inglês do começo ao fim.' },
    curiosity: {
      pt: 'A Costa Rica aboliu o exército em 1948 e investiu o dinheiro em escolas e saúde. O país tem cerca de 5% de todas as espécies do planeta, e mais de um quarto do território é protegido em parques e reservas.',
      en: 'Costa Rica abolished its army in 1948 and spent the money on schools and health care. The country has about 5% of all the species on the planet, and more than a quarter of its land is protected in parks and reserves.',
    },
  },
  'en:b1:02': {
    boss: { name: 'Ixchel, a guia maia', icon: '👩🏽', about: 'Descendente dos maias, ela conhece cada pedra de Tikal. Na conversa, quer ver se você entende a história do povo dela em inglês.' },
    curiosity: {
      pt: 'Tikal foi uma das maiores cidades maias, com talvez 90 mil habitantes. Os templos passam da copa da selva, e em 2018 lasers revelaram milhares de construções ainda escondidas sob as árvores da região.',
      en: 'Tikal was one of the largest Maya cities, with perhaps 90,000 people. Its temples rise above the jungle canopy, and in 2018 lasers revealed thousands of buildings still hidden under the trees of the region.',
    },
  },
  'en:b1:03': {
    boss: { name: 'Marisol, a bióloga marinha', icon: '👩🏽‍🔬', about: 'Ela cuida das tartarugas marinhas e dos recifes do Caribe mexicano e fica furiosa com quem deixa lixo na areia. Só deixa seguir viagem quem conversa com ela em inglês sobre o mar que ela protege.' },
    curiosity: {
      pt: 'Até 1970, Cancún era uma ilha quase vazia, com poucas famílias de pescadores. O governo mexicano escolheu o lugar para criar um polo turístico, e hoje a cidade recebe milhões de visitantes por ano. No litoral fica o Sistema Recifal Mesoamericano, a segunda maior barreira de corais do mundo.',
      en: 'Until 1970, Cancún was an almost empty island with a few fishing families. The Mexican government chose it to build a tourist center, and today the city gets millions of visitors a year. Along the coast is the Mesoamerican Reef, the second largest barrier reef in the world.',
    },
  },
  'en:b1:04': {
    boss: { name: 'Itzel, a guia maia', icon: '🧭', about: 'Guia de bicicleta e professora de ioga, ela conhece cada pedra das ruínas e cuida do hostel ecológico onde trabalha. Só deixa seguir viagem quem conversa com ela em inglês sobre as ruínas, o bem-estar e a natureza.' },
    curiosity: {
      pt: 'Tulum foi uma das últimas cidades construídas pelos maias e ainda era habitada quando os espanhóis chegaram, por volta de 1518. O nome antigo era Zamá, que quer dizer amanhecer, porque o sol nasce no mar bem em frente ao templo. O muro que cerca a cidade deu o nome atual: tulum significa muralha em maia.',
      en: 'Tulum was one of the last cities built by the Maya, and people still lived there when the Spanish arrived, around 1518. Its old name was Zamá, which means dawn, because the sun rises from the sea right in front of the temple. The wall around the city gave it its present name: tulum means wall in Maya.',
    },
  },
  'en:b1:05': {
    boss: { name: 'Paloma, a guia de arte', icon: '👩🏽‍🎨', about: 'Ela conhece cada quadro de Frida Kahlo, cada mural de Diego Rivera e cada esquina do centro histórico. Só deixa seguir viagem quem conversa com ela em inglês sobre arte, história e a vida na cidade grande.' },
    curiosity: {
      pt: 'A Cidade do México foi construída em cima de Tenochtitlán, a capital asteca, que ficava numa ilha no meio de um lago. Como o solo é mole, a cidade afunda alguns centímetros por ano, e dá para ver a catedral do Zócalo levemente torta. A casa de Frida Kahlo, a Casa Azul, virou museu em 1958.',
      en: 'Mexico City was built on top of Tenochtitlán, the Aztec capital, which stood on an island in the middle of a lake. Because the ground is soft, the city sinks a few centimeters every year, and you can see that the cathedral in the Zócalo leans a little. Frida Kahlo’s home, the Blue House, became a museum in 1958.',
    },
  },
  'en:b1:06': {
    boss: { name: 'Raúl, o mergulhador do penhasco', icon: '🏊🏽‍♂️', about: 'Ele salta todo dia de um penhasco de 35 metros em La Quebrada, inclusive à noite, com tochas nas mãos. Só deixa seguir viagem quem conversa com ele em inglês sobre coragem, o mar e a velha Acapulco das estrelas.' },
    curiosity: {
      pt: 'Os mergulhadores de La Quebrada saltam de cerca de 35 metros desde os anos 1930. Eles precisam pular no momento exato em que a onda entra na fenda entre as pedras, porque só assim a água fica funda o bastante. Nos anos 1950 e 1960, Acapulco recebia estrelas como Elizabeth Taylor e Frank Sinatra, e John e Jackie Kennedy passaram a lua de mel lá.',
      en: 'The cliff divers of La Quebrada have jumped from about 35 meters since the 1930s. They must jump at the exact moment a wave comes into the narrow gap between the rocks, because only then is the water deep enough. In the 1950s and 1960s, Acapulco welcomed stars like Elizabeth Taylor and Frank Sinatra, and John and Jackie Kennedy spent their honeymoon there.',
    },
  },
  'en:b1:07': {
    boss: { name: 'Kendra, a astronauta', icon: '👩🏽‍🚀', about: 'Engenheira e ex-piloto, ela já foi à Estação Espacial e hoje treina os novos astronautas da NASA em Houston. Só deixa seguir viagem quem conversa com ela em inglês sobre o espaço, a ciência e o futuro.' },
    curiosity: {
      pt: 'A primeira palavra dita da Lua, em 1969, foi "Houston": Neil Armstrong avisou "Houston, Tranquility Base here. The Eagle has landed." O Centro Espacial Johnson, onde fica o Controle da Missão, treina os astronautas americanos desde os anos 1960. Houston também tem o maior complexo médico do mundo, o Texas Medical Center.',
      en: 'The first word spoken from the Moon, in 1969, was "Houston": Neil Armstrong said "Houston, Tranquility Base here. The Eagle has landed." The Johnson Space Center, home of Mission Control, has trained American astronauts since the 1960s. Houston also has the largest medical complex in the world, the Texas Medical Center.',
    },
  },
  'en:b1:08': {
    boss: { name: 'Maria, a guarda-parque do Álamo', icon: '🎖️', about: 'Ela conhece de cor cada um dos treze dias do cerco do Álamo e cada pedra das velhas missões espanholas. Só deixa seguir viagem quem conversa com ela em inglês sobre a história do Texas e a vida no velho oeste.' },
    curiosity: {
      pt: 'O Álamo começou como a Missão San Antonio de Valero, uma igreja espanhola de 1718, e só depois virou forte. Em 1836, cerca de duzentos defensores resistiram por treze dias ao exército do general Santa Anna. O River Walk, o calçadão de quilômetros na beira do rio, nasceu de um projeto dos anos 1930 para proteger a cidade das enchentes.',
      en: 'The Alamo began as Mission San Antonio de Valero, a Spanish church from 1718, and only later became a fort. In 1836, about two hundred defenders held out for thirteen days against the army of General Santa Anna. The River Walk, a path of several kilometers along the river, grew out of a 1930s project to protect the city from floods.',
    },
  },
  'en:b1:09': {
    boss: { name: 'Big Earl, o trompetista', icon: '🎺', about: 'Ele toca trompete nas esquinas do French Quarter há mais de quarenta anos e conhece cada clube de jazz da Frenchmen Street. Só deixa seguir viagem quem conversa com ele em inglês sobre música, o Mardi Gras e a força da cidade.' },
    curiosity: {
      pt: 'Nova Orleans é chamada de berço do jazz: no começo do século 20, músicos como Louis Armstrong misturaram ritmos africanos, blues e marchas de bandas de metais. No Mardi Gras, o carnaval da cidade, as pessoas nos carros alegóricos jogam colares de contas para o público. A cidade fica em boa parte abaixo do nível do mar, protegida por diques.',
      en: 'New Orleans is called the birthplace of jazz: in the early 20th century, musicians such as Louis Armstrong mixed African rhythms, blues and brass band marches. During Mardi Gras, the city carnival, people on the floats throw bead necklaces to the crowd. Much of the city lies below sea level, protected by levees.',
    },
  },
  'en:b1:10': {
    boss: { name: 'Tía Mercedes, a dona do café cubano', icon: '👵🏽', about: 'Ela chegou de Havana ainda criança e há cinquenta anos serve cafezinho na janelinha do seu café em Little Havana. Só deixa seguir viagem quem conversa com ela em inglês sobre a história da família, a Ocean Drive e a noite de Miami.' },
    curiosity: {
      pt: 'Miami Beach tem a maior coleção de prédios Art Deco do mundo: são centenas de hotéis dos anos 1930 pintados em tons pastel. Desde os anos 1960, milhares de cubanos chegaram à cidade, e o bairro de Little Havana virou o coração dessa comunidade. Hoje, mais da metade dos moradores de Miami fala espanhol em casa.',
      en: 'Miami Beach has the largest collection of Art Deco buildings in the world: hundreds of hotels from the 1930s painted in pastel colors. Since the 1960s, thousands of Cubans have arrived in the city, and the Little Havana neighborhood became the heart of that community. Today, more than half of the people in Miami speak Spanish at home.',
    },
  },
  'en:b1:11': {
    boss: { name: 'Capitã Jo, a caçadora de tesouros', icon: '🧭', about: 'Ela passou a vida mergulhando atrás de navios afundados e conhece cada recife entre Key West e Dry Tortugas. Só deixa seguir viagem quem conversa com ela em inglês sobre a estrada sobre o mar, os tesouros perdidos e os personagens da ilha.' },
    curiosity: {
      pt: 'A Overseas Highway liga Miami a Key West por cerca de 180 quilômetros de ilhas e pontes; a mais famosa, a Seven Mile Bridge, tem quase 11 quilômetros sobre o mar. Em Key West, galos e galinhas andam soltos pelas ruas, e na casa de Ernest Hemingway vivem dezenas de gatos, muitos com seis dedos nas patas.',
      en: 'The Overseas Highway links Miami to Key West across about 180 kilometers of islands and bridges; the most famous one, the Seven Mile Bridge, runs for almost 11 kilometers over the sea. In Key West, roosters and hens walk freely in the streets, and dozens of cats live in Ernest Hemingway’s house, many of them with six toes on their paws.',
    },
  },
  'en:b1:12': {
    boss: { name: 'Gloria, a avó que ama montanha-russa', icon: '👵🏼', about: 'Aos 75 anos, ela tem passe anual de todos os parques e já andou em cada montanha-russa de Orlando dezenas de vezes. Só deixa seguir viagem quem conta para ela, em inglês, sobre os brinquedos, a magia dos parques e a Orlando de verdade, com os lagos e as tempestades de verão.' },
    curiosity: {
      pt: 'Antes dos parques temáticos, Orlando era uma cidadezinha cercada de laranjais. Hoje recebe mais de 70 milhões de visitantes por ano, mais do que qualquer outra cidade dos Estados Unidos. No verão, quase toda tarde cai uma tempestade com raios, e os brinquedos ao ar livre fecham até ela passar.',
      en: 'Before the theme parks, Orlando was a small town surrounded by orange groves. Today it welcomes more than 70 million visitors a year, more than any other city in the United States. In summer, a thunderstorm with lightning comes almost every afternoon, and the outdoor rides close until it passes.',
    },
  },
  'en:b1:13': {
    boss: { name: 'Ruby Mae, a rainha do country', icon: '👩🏼‍🎤', about: 'Ela chegou a Nashville aos 18 anos com uma mala e um violão, tocou na rua por gorjeta e virou estrela. Só deixa seguir viagem quem conversa com ela em inglês sobre a vida de músico, os instrumentos do country e as roupas de brilho de palco.' },
    curiosity: {
      pt: 'Nashville é chamada de Music City: o programa de rádio Grand Ole Opry vai ao ar de lá desde 1925, e nos bares da Broadway tem música ao vivo de graça desde as dez da manhã. A cidade também tem uma réplica em tamanho real do Partenon de Atenas, construída em 1897.',
      en: 'Nashville is called Music City: the Grand Ole Opry radio show has been on the air from there since 1925, and the bars on Broadway have free live music from ten in the morning. The city also has a full-size replica of the Parthenon in Athens, built in 1897.',
    },
  },
  'en:b1:14': {
    boss: { name: 'Vince, o sósia do Elvis', icon: '🕺🏻', about: 'De macacão branco, costeletas e óculos escuros, ele imita o Rei do Rock na porta dos estúdios de Memphis há trinta anos. Só deixa seguir viagem quem conversa com ele em inglês sobre o rock, Graceland e a história dos direitos civis.' },
    curiosity: {
      pt: 'Memphis é chamada de berço do rock: foi num estudiozinho da cidade que Elvis Presley gravou a primeira música, em 1954. A cidade também guarda o Lorraine Motel, onde Martin Luther King Jr. foi assassinado em 1968, hoje o Museu Nacional dos Direitos Civis. E num hotel do centro, patos descem de elevador todo dia às 11h e andam num tapete vermelho até o chafariz.',
      en: 'Memphis is called the birthplace of rock and roll: in a tiny studio in the city, Elvis Presley recorded his first song in 1954. The city is also home to the Lorraine Motel, where Martin Luther King Jr. was assassinated in 1968, now the National Civil Rights Museum. And in a downtown hotel, ducks ride the elevator every day at 11 a.m. and walk on a red carpet to the fountain.',
    },
  },
  'en:b1:15': {
    boss: { name: "Dolores, a artista da estrada", icon: "👩🏽‍🎨", about: "Ela dirige uma picape velha pela Rota 66 há trinta anos, pintando o deserto e vendendo cerâmica nas feiras. Só deixa seguir viagem quem conversa com ela em inglês sobre a estrada, a arte dos povos Pueblo e a comida apimentada do Novo México." },
    curiosity: {
      pt: "Santa Fe é a capital estadual mais antiga dos Estados Unidos: foi fundada pelos espanhóis em 1610, antes até da chegada dos peregrinos do Mayflower. Por lei, quase todas as construções do centro precisam ter o estilo de adobe, e no restaurante a pergunta oficial do estado é \"Red or green?\", sobre a cor da pimenta. Quem quer as duas responde \"Christmas\".",
      en: "Santa Fe is the oldest state capital in the United States: the Spanish founded it in 1610, even before the Mayflower pilgrims arrived. By law, almost every building downtown must have the adobe style, and in restaurants the official state question is \"Red or green?\", about the color of the chile. If you want both, you say \"Christmas\".",
    },
  },
  'en:b1:16': {
    boss: { name: "Nina, a guarda-parque do cânion", icon: "🥾", about: "Ela trabalha no Grand Canyon há vinte anos e já desceu e subiu o cânion mais de mil vezes. Só deixa seguir viagem quem conversa com ela em inglês sobre as rochas, os animais e a segurança na trilha." },
    curiosity: {
      pt: "O Grand Canyon tem 446 quilômetros de comprimento e quase 2 quilômetros de profundidade, e as rochas do fundo têm quase dois bilhões de anos. Lá embaixo, na aldeia de Supai, do povo havasupai, a correspondência ainda chega no lombo de mulas: é a única rota dos correios dos Estados Unidos feita assim até hoje.",
      en: "The Grand Canyon is 446 kilometers long and almost 2 kilometers deep, and the rocks at the bottom are almost two billion years old. Down in the village of Supai, home of the Havasupai people, the mail still arrives on the backs of mules: it is the only route of the US Postal Service that still works this way.",
    },
  },
  'en:b1:17': {
    boss: { name: "Nizhoni, a tecelã navajo", icon: "🧶", about: "Ela tece tapetes como a mãe e a avó, cria ovelhas perto das grandes rochas e conhece todas as histórias do vale. Só deixa seguir viagem quem conversa com ela em inglês, com respeito, sobre a terra, as tradições e o cinema do Velho Oeste." },
    curiosity: {
      pt: "Monument Valley fica dentro da Nação Navajo, na divisa entre Utah e Arizona, e o nome navajo quer dizer “vale entre as rochas”. O diretor John Ford filmou sete faroestes ali, a partir de No Tempo das Diligências (1939), e foi na estrada que leva ao vale que Forrest Gump decidiu parar de correr. Curiosidade: no verão, a Nação Navajo adianta o relógio e o resto do Arizona não, então o horário muda quando você entra na reserva.",
      en: "Monument Valley is inside the Navajo Nation, on the border between Utah and Arizona, and its Navajo name means “valley between the rocks”. Director John Ford filmed seven westerns there, starting with Stagecoach (1939), and it was on the road to the valley that Forrest Gump decided to stop running. Fun fact: in summer, the Navajo Nation moves its clocks forward and the rest of Arizona does not, so the time changes when you enter the reservation.",
    },
  },
  'en:b1:18': {
    boss: { name: "Vinnie, o mágico da Strip", icon: "🎩", about: "Ele faz mágica nos palcos de Las Vegas há quarenta anos e conhece todos os truques dos cassinos. Só deixa seguir viagem quem conversa com ele em inglês sobre jogos, shows e a vida que nunca para na cidade das luzes, sem perder a cabeça (nem o dinheiro)." },
    curiosity: {
      pt: "Las Vegas quer dizer “as campinas” em espanhol: no século 19, era um ponto de descanso com fontes de água no meio do deserto de Mojave. Hoje, a cidade celebra dezenas de milhares de casamentos por ano, muitos em capelinhas onde um imitador do Elvis pode conduzir a cerimônia. E os cassinos quase não têm relógios nem janelas, para ninguém perceber as horas passando.",
      en: "Las Vegas means “the meadows” in Spanish: in the 19th century, it was a resting place with springs of water in the middle of the Mojave Desert. Today, the city celebrates tens of thousands of weddings every year, many in little chapels where an Elvis impersonator can lead the ceremony. And casinos have almost no clocks or windows, so nobody notices the hours go by.",
    },
  },
  'en:b1:19': {
    boss: { name: "Sargento Bill, o veterano da Marinha", icon: "🎖️", about: "Ele passou trinta anos nos navios da Marinha e hoje mostra a baía de San Diego aos turistas, ainda falando aos berros, como se desse ordens no convés. Só deixa seguir viagem quem conversa com ele em inglês sobre navios, focas, baleias e a vida tranquila da cidade, sem enjoar no mar." },
    curiosity: {
      pt: "San Diego é considerada o lugar onde a Califórnia começou: em 1769, frades espanhóis fundaram ali a primeira das 21 missões do estado. Todo inverno, as baleias-cinzentas passam pela costa da cidade numa migração de mais de 15 mil quilômetros, ida e volta, entre o Alasca e o México. E as manhãs de maio e junho são tão nubladas que ganharam apelido: “May Gray” e “June Gloom”.",
      en: "San Diego is known as the place where California began: in 1769, Spanish friars founded the first of the state’s 21 missions there. Every winter, gray whales pass the city’s coast on a migration of more than 15,000 kilometers, there and back, between Alaska and Mexico. And the mornings of May and June are so cloudy that they have nicknames: “May Gray” and “June Gloom”.",
    },
  },
  'en:b1:20': {
    boss: { name: "Stella, a diretora de Hollywood", icon: "🎬", about: "Exigente até o último detalhe, ela dirige filmes desde os 25 anos e já levou atores desconhecidos ao tapete vermelho. Só deixa seguir viagem quem conversa com ela em inglês sobre cinema, fama e o trânsito de Los Angeles, como um ator de verdade." },
    curiosity: {
      pt: "O famoso letreiro de Hollywood nasceu em 1923 como propaganda de um loteamento e dizia “HOLLYWOODLAND”; as quatro últimas letras saíram em 1949. Cada letra tem cerca de 14 metros de altura. E a Calçada da Fama, no Hollywood Boulevard, já tem mais de 2.700 estrelas com nomes de artistas.",
      en: "The famous Hollywood sign was born in 1923 as an advertisement for new houses, and it said “HOLLYWOODLAND”; the last four letters came down in 1949. Each letter is about 14 meters tall. And the Walk of Fame, on Hollywood Boulevard, has more than 2,700 stars with the names of artists.",
    },
  },
  'en:b1:21': {
    boss: { name: "Walt, o poeta eremita", icon: "📜", about: "Ele mora sozinho há trinta anos numa cabana sem luz elétrica, no meio das sequoias, e escreve tudo à mão. Só deixa seguir viagem quem conversa com ele em inglês sobre a estrada, a floresta e o silêncio, sem olhar o celular." },
    curiosity: {
      pt: "O nome Big Sur vem do espanhol “el sur grande”, o grande sul, como os colonos de Monterey chamavam aquela costa selvagem. A estrada Highway 1 levou 18 anos para ser construída e só abriu em 1937; a famosa ponte Bixby Creek tem cerca de 80 metros de altura. Até hoje, deslizamentos de terra às vezes fecham a estrada por meses.",
      en: "The name Big Sur comes from the Spanish “el sur grande”, the big south, as the settlers in Monterey called that wild coast. Highway 1 took 18 years to build and only opened in 1937; the famous Bixby Creek Bridge is about 80 meters high. Even today, landslides sometimes close the road for months.",
    },
  },
  'en:b1:22': {
    boss: { name: "Frankie, o condutor do bondinho", icon: "🚋", about: "Antes de conduzir o bondinho mais antigo da cidade, ele foi guia em Alcatraz por vinte anos. Só deixa seguir viagem quem conversa com ele em inglês sobre as ladeiras, a velha prisão e a San Francisco das startups, sem largar o poste na descida." },
    curiosity: {
      pt: "Os bondinhos de San Francisco começaram a rodar em 1873 e são puxados por um cabo de aço que corre debaixo da rua; hoje são um dos últimos sistemas desse tipo ainda funcionando no mundo. A ponte Golden Gate abriu em 1937, e a cor dela tem nome: “laranja internacional”. Já Alcatraz foi prisão federal de 1934 a 1963.",
      en: "San Francisco’s cable cars started running in 1873, and they are pulled by a steel cable that moves under the street; today they are one of the last systems of this kind still working in the world. The Golden Gate Bridge opened in 1937, and its color has a name: “international orange”. Alcatraz was a federal prison from 1934 to 1963.",
    },
  },
  'en:b1:23': {
    boss: { name: "Rita, a escaladora do El Capitan", icon: "🧗", about: "Ela já subiu o El Capitan mais de trinta vezes e passa os invernos numa cabana na neve. Só deixa seguir viagem quem conversa com ela em inglês sobre escalada, ursos e o frio da montanha, sem olhar para baixo." },
    curiosity: {
      pt: "O El Capitan tem cerca de 900 metros de granito na vertical, e a primeira escalada, em 1958, levou 47 dias espalhados por mais de um ano. A Yosemite Falls cai 739 metros, uma das cachoeiras mais altas da América do Norte. E foi para proteger este vale e as sequoias gigantes que Abraham Lincoln assinou uma lei em 1864, a primeira do tipo nos Estados Unidos.",
      en: "El Capitan is about 900 meters of vertical granite, and the first climb, in 1958, took 47 days over more than a year. Yosemite Falls drops 739 meters, one of the highest waterfalls in North America. And to protect this valley and the giant sequoias, Abraham Lincoln signed a law in 1864, the first of its kind in the United States.",
    },
  },
  'en:b1:24': {
    boss: { name: "June, a dona da livraria", icon: "📚", about: "Ela passa os dias entre estantes e cafés, olha feio para quem faz barulho e conhece cada food truck da cidade. Só deixa seguir viagem quem conversa com ela em inglês sobre livros, café e bicicletas na garoa." },
    curiosity: {
      pt: "O nome da cidade foi decidido no cara ou coroa, em 1845: os dois fundadores queriam homenagear as suas cidades natais, Portland (no Maine) e Boston, e Portland ganhou. A Powell’s City of Books ocupa um quarteirão inteiro e tem cerca de um milhão de livros, novos e usados. E o International Rose Test Garden tem mais de 10 mil roseiras de mais de 600 tipos, por isso Portland é a City of Roses.",
      en: "The city’s name was chosen with a coin toss in 1845: the two founders wanted to name it after their hometowns, Portland (in Maine) and Boston, and Portland won. Powell’s City of Books fills a whole city block and has about a million new and used books. And the International Rose Test Garden has more than 10,000 rose bushes of over 600 kinds, which is why Portland is the City of Roses.",
    },
  },
  'en:b1:25': {
    boss: { name: "Ray, o peixeiro do mercado", icon: "🐟", about: "Ele arremessa salmões no mercado há vinte anos e nunca deixou um cair. Só deixa seguir viagem quem conversa com ele em inglês sobre peixe, chuva, música e o caminho até o Canadá." },
    curiosity: {
      pt: "O Pike Place Market abriu em 1907 e é um dos mercados públicos mais antigos dos Estados Unidos ainda funcionando; lá os peixeiros jogam os peixes por cima do balcão para os clientes verem. O Space Needle, de 184 metros, foi construído para a Feira Mundial de 1962. E apesar da fama de chuvosa, Seattle tem menos chuva por ano que Nova York: o que ela tem é muito dia nublado e garoa.",
      en: "Pike Place Market opened in 1907 and is one of the oldest public markets in the United States that still works today; there, the fishmongers throw fish over the counter for the customers to see. The 184-meter Space Needle was built for the 1962 World’s Fair. And even with its rainy fame, Seattle gets less rain per year than New York: what it has is lots of cloudy days and drizzle.",
    },
  },
  'en:b1:26': {
    boss: { name: "Agente Claire, da fronteira canadense", icon: "🍁", about: "Ela confere passaportes na fronteira há quinze anos, sempre simpática e sempre rigorosa. Só carimba o passaporte de quem conversa com ela em inglês sobre documentos, a vida canadense e a viagem inteira desde a Costa Rica." },
    curiosity: {
      pt: "O Stanley Park é maior que o Central Park de Nova York, e o calçadão em volta dele tem uns 9 quilômetros. Em 2010, Vancouver recebeu as Olimpíadas de Inverno, e o Canadá ganhou o ouro no hóquei masculino e no feminino. E a moeda de um dólar canadense tem um mergulhão (loon, em inglês), por isso o povo a chama de loonie.",
      en: "Stanley Park is bigger than New York’s Central Park, and the seawall around it is about 9 kilometers long. In 2010, Vancouver hosted the Winter Olympics, and Canada won gold in both men’s and women’s hockey. And the Canadian one-dollar coin has a loon on it, so people call it the loonie.",
    },
  },
  'en:b2:01': {
    boss: { name: "Dale, o gerente durão do aeroporto", icon: "🧾", about: "Ele cuida da locadora de carros e do portão de embarque e conhece cada regra de cada contrato. No B2, o chefão não faz prova: você precisa argumentar em inglês, com educação e firmeza, para não pagar o que não deve." },
    curiosity: {
      pt: "O Lago Hood, em Anchorage, é a base de hidroaviões mais movimentada do mundo. Em 1964, a cidade sofreu o terremoto de magnitude 9,2, o mais forte da história dos Estados Unidos. E é daqui que sai, todo mês de março, a largada cerimonial da Iditarod, a famosa corrida de trenós puxados por cães.",
      en: "Lake Hood, in Anchorage, is the busiest floatplane base in the world. In 1964, the city was hit by a magnitude 9.2 earthquake, the strongest in United States history. And every March, the ceremonial start of the Iditarod, the famous sled dog race, happens right here.",
    },
  },
  'en:b2:02': {
    boss: { name: "Hank, o guia de montanha teimoso", icon: "🏔️", about: "Ele já subiu o Denali doze vezes e acha que sabe tudo, do tempo ao futuro do parque. Para seguir viagem, você precisa discordar dele em inglês, com bons argumentos e sem perder a educação." },
    curiosity: {
      pt: "Com 6.190 metros, o Denali é a montanha mais alta da América do Norte, e o nome quer dizer “a alta” na língua de um povo atabascano da região. O parque é maior que o estado de New Hampshire e tem uma única estrada, de cerca de 150 quilômetros, onde carros particulares quase não entram. E só mais ou menos metade dos alpinistas que tentam chegar ao cume consegue.",
      en: "At 6,190 meters, Denali is the highest mountain in North America, and its name means “the high one” in the language of an Athabascan people of the region. The park is bigger than the state of New Hampshire and has a single road, about 150 kilometers long, where private cars are mostly not allowed. And only about half of the climbers who try to reach the summit make it.",
    },
  },
  'en:b2:03': {
    boss: { name: "Rick, o dono da agência de passeios", icon: "🚢", about: "Ele vende passeios para os turistas dos navios e quer cada vez mais navios na cidade. Para seguir viagem, você precisa debater com ele em inglês, numa reunião da cidade e no balcão da agência, até chegar a um acordo." },
    curiosity: {
      pt: "Juneau é a capital do Alasca desde 1906, e não há estrada que a ligue ao resto do país: tudo chega de barco ou de avião. A Geleira Mendenhall fica a uns vinte minutos do centro. E em 2023 a cidade, de cerca de 32 mil moradores, recebeu mais de 1,6 milhão de passageiros de cruzeiro, o que levou a um grande debate sobre limites.",
      en: "Juneau has been the capital of Alaska since 1906, and no road connects it to the rest of the country: everything arrives by boat or plane. The Mendenhall Glacier is about twenty minutes from downtown. And in 2023 the city, home to about 32,000 people, received more than 1.6 million cruise passengers, which started a big debate about limits.",
    },
  },
  'en:b2:04': {
    boss: { name: "Marge, a dona das cabanas", icon: "🪵", about: "Ela aluga cabanas de troncos à beira de um lago há quarenta invernos e é famosa por nunca baixar o preço. Só deixa seguir viagem quem negocia com ela em inglês e defende o próprio conforto sem perder a educação." },
    curiosity: {
      pt: "Em 1896, encontraram ouro num riacho perto do rio Klondike, e dezenas de milhares de pessoas partiram para o norte. Dawson chegou a ter cerca de 30 mil moradores e depois encolheu para poucas centenas quando o ouro acabou. Hoje o Yukon inteiro tem cerca de 45 mil habitantes, a maioria em Whitehorse, e a aurora boreal aparece no céu do fim de agosto até abril.",
      en: "In 1896, gold was found in a creek near the Klondike River, and tens of thousands of people headed north. Dawson grew to about 30,000 people and then shrank to a few hundred when the gold ran out. Today the whole Yukon has about 45,000 people, most of them in Whitehorse, and the northern lights fill the sky from late August to April.",
    },
  },
  'en:b2:05': {
    boss: { name: "Doug, o guarda-parque rigoroso", icon: "🐻", about: "Ele patrulha as estradas do parque há vinte anos e não deixa passar nenhuma regra, mas também é vereador e quer empregos para a cidade. Só deixa seguir viagem quem conversa com ele em inglês sobre multas, ursos e o futuro de Banff, com bons argumentos." },
    curiosity: {
      pt: "Banff é o parque nacional mais antigo do Canadá, criado em 1885 depois que trabalhadores da ferrovia encontraram fontes termais numa caverna. Na rodovia que corta o parque, dezenas de passagens para animais, por cima e por baixo da pista, reduziram os atropelamentos de animais grandes em mais de 80%. E só pode morar na cidade quem trabalha ou estuda dentro do parque.",
      en: "Banff is Canada’s oldest national park, created in 1885 after railway workers found hot springs in a cave. On the highway through the park, dozens of wildlife crossings, over and under the road, have cut collisions with large animals by more than 80%. And only people who work or study inside the park can live in the town.",
    },
  },
  'en:b2:06': {
    boss: { name: "Brenda, a gerente do hotel-castelo", icon: "🏰", about: "Ela comanda o hotel mais famoso da beira do lago e acha que hóspede que paga caro merece tudo, até carro na porta do outro lago. Só deixa seguir viagem quem reclama com educação em inglês e defende um parque aberto para todos." },
    curiosity: {
      pt: "A cor azul-turquesa do Lago Louise vem de um pó finíssimo de rocha que as geleiras moem e a água derretida traz até o lago; esse pó reflete a luz do sol. A estrada para o vizinho Lago Moraine fechou para carros particulares em 2023: hoje se chega lá de ônibus, de bicicleta ou a pé. E a casa de chá do Lago Agnes, no alto de uma trilha, funciona há mais de cem anos.",
      en: "Lake Louise gets its turquoise color from very fine rock powder that glaciers grind and meltwater carries into the lake; the powder reflects sunlight. The road to nearby Moraine Lake closed to private cars in 2023: today you get there by bus, by bike or on foot. And the Lake Agnes teahouse, at the top of a trail, has been open for more than a hundred years.",
    },
  },
  'en:b2:07': {
    boss: { name: "Wade, o organizador do rodeio", icon: "🤠", about: "Ele organiza o rodeio há trinta anos e ainda tem uma loja de botas no centro. Defende a tradição com unhas e dentes. Só deixa seguir viagem quem debate com ele em inglês sobre o bem-estar dos animais e não aceita bota com defeito calado." },
    curiosity: {
      pt: "O Calgary Stampede começou em 1912 e se chama de “o maior espetáculo ao ar livre do mundo”: são dez dias em julho, com mais de um milhão de visitantes, rodeio, corridas de carroça e café da manhã de panquecas grátis pela cidade. No inverno, o vento chinook desce das Montanhas Rochosas e pode subir a temperatura em mais de 20 graus em poucas horas. E o centro tem uma das maiores redes de passarelas suspensas do mundo.",
      en: "The Calgary Stampede started in 1912 and calls itself “the greatest outdoor show on earth”: ten days in July, with more than a million visitors, rodeo, chuckwagon races and free pancake breakfasts all over town. In winter, the chinook wind comes down from the Rocky Mountains and can raise the temperature by more than 20 degrees in a few hours. And downtown has one of the largest skywalk networks in the world.",
    },
  },
  'en:b2:08': {
    boss: { name: "Clyde, o fazendeiro de Montana", icon: "🦬", about: "Ele cria gado na divisa do parque há cinquenta anos, não gosta nada dos lobos e ainda é dono do camping da entrada. Só deixa seguir viagem quem debate com ele em inglês sobre a natureza e defende a vaga reservada sem perder a calma." },
    curiosity: {
      pt: "Yellowstone foi o primeiro parque nacional do mundo, criado em 1872. Ele fica em cima de um supervulcão e guarda cerca de metade dos gêiseres do planeta; o Old Faithful entra em erupção mais ou menos a cada hora e meia. Os lobos sumiram do parque nos anos 1920 e foram trazidos de volta em 1995: com eles, os alces mudaram de comportamento, e salgueiros e castores voltaram às margens dos rios.",
      en: "Yellowstone was the world’s first national park, created in 1872. It sits on a supervolcano and has about half of the planet’s geysers; Old Faithful erupts roughly every hour and a half. Wolves disappeared from the park in the 1920s and were brought back in 1995: with them, the elk changed their behavior, and willows and beavers returned to the riverbanks.",
    },
  },
  'en:b2:09': {
    boss: { name: "Gus, o dono da locadora de motos", icon: "🏍️", about: "Ele aluga motos para o grande encontro de motoqueiros de agosto e é patriota até a alma. Só deixa seguir viagem quem debate com ele em inglês sobre a história do monumento e defende o próprio depósito com provas na mão." },
    curiosity: {
      pt: "Os quatro rostos do Monte Rushmore (Washington, Jefferson, Theodore Roosevelt e Lincoln) foram esculpidos entre 1927 e 1941 por cerca de 400 trabalhadores, e a maior parte da rocha saiu com dinamite. As Black Hills são sagradas para o povo lakota: um tratado de 1868 garantia essas terras a eles, mas o governo as tomou depois que encontraram ouro. Em 1980, a Suprema Corte mandou pagar uma indenização, e os lakotas recusaram o dinheiro: querem a terra.",
      en: "The four faces of Mount Rushmore (Washington, Jefferson, Theodore Roosevelt and Lincoln) were carved between 1927 and 1941 by about 400 workers, and most of the rock was removed with dynamite. The Black Hills are sacred to the Lakota people: an 1868 treaty promised the land to them, but the government took it after gold was found. In 1980, the Supreme Court ordered compensation, and the Lakota refused the money: they want the land.",
    },
  },
  'en:b2:10': {
    boss: { name: "Chad, o incorporador imobiliário", icon: "🏗️", about: "Ele quer encher Denver de torres de luxo e acha que barulho de obra é sinal de progresso. Só deixa seguir viagem quem debate com ele em inglês sobre aluguéis e despejos e consegue um desconto quando a obra não deixa ninguém dormir." },
    curiosity: {
      pt: "Denver é a “cidade a uma milha de altitude”: um degrau da escadaria do Capitólio estadual fica exatamente a 1.609 metros acima do nível do mar. O Colorado tem mais de cinquenta montanhas com mais de 14 mil pés (uns 4.270 metros), e quem sobe todas coleciona as “fourteeners”. Perto da cidade, um anfiteatro de shows foi construído entre duas pedras vermelhas gigantes, com um som famoso no mundo todo.",
      en: "Denver is the “Mile High City”: one step of the state capitol’s staircase is exactly 1,609 meters above sea level. Colorado has more than fifty mountains over 14,000 feet (about 4,270 meters), and people who climb them all collect the “fourteeners”. Near the city, a concert amphitheater was built between two giant red rocks, and its sound is famous all over the world.",
    },
  },
  'en:b2:11': {
    boss: { name: "Sal, o pizzaiolo e candidato a vereador", icon: "🍕", about: "Ele faz a pizza de massa alta mais famosa do bairro e agora quer ser vereador. Esquentado, defende as duas coisas aos gritos e com as mãos no ar. Só deixa seguir viagem quem debate com ele em inglês, de pizza a transporte público, sem se assustar com o temperamento dele." },
    curiosity: {
      pt: "Em 1871, um grande incêndio destruiu boa parte de Chicago, e a cidade se reconstruiu com aço: em 1885, ergueu o que muitos consideram o primeiro arranha-céu do mundo, com dez andares. Em 1900, engenheiros inverteram o curso do rio para ele correr para longe do lago, e desde 1962 o rio é tingido de verde no Dia de São Patrício. A pizza de massa alta nasceu aqui nos anos 1940.",
      en: "In 1871, a great fire destroyed much of Chicago, and the city rebuilt itself with steel: in 1885, it put up what many people consider the world’s first skyscraper, ten floors tall. In 1900, engineers reversed the river so it flows away from the lake, and since 1962 the river has been dyed green on St. Patrick’s Day. Deep-dish pizza was born here in the 1940s.",
    },
  },
  'en:b2:12': {
    boss: { name: "Duane, o vendedor de carros usados", icon: "🚗", about: "Trabalhou vinte anos na linha de montagem e hoje vende carros usados. Tem opinião sobre tudo, de robôs a sindicatos. Só deixa seguir viagem quem discute com ele em inglês, sobre empregos e sobre a van que ele vendeu, sem perder a calma." },
    curiosity: {
      pt: "Em 1913, Henry Ford criou perto de Detroit a linha de montagem móvel, e a cidade virou a capital mundial do automóvel. Em 1959, nasceu aqui a gravadora Motown, que lançou estrelas da música soul. Depois, a população caiu de quase 1,9 milhão para cerca de 640 mil e, em 2013, a cidade pediu a maior falência municipal da história dos Estados Unidos. Hoje dá a volta por cima, com hortas em terrenos vazios e um centro cheio de vida. Curiosidade: do outro lado do rio, a cidade canadense de Windsor fica ao sul de Detroit.",
      en: "In 1913, Henry Ford created the moving assembly line near Detroit, and the city became the car capital of the world. In 1959, the Motown record label was born here and made soul music stars famous. Later, the population fell from almost 1.9 million to about 640,000, and in 2013 the city filed for the largest city bankruptcy in American history. Today it is bouncing back, with gardens on empty lots and a lively downtown. Fun fact: across the river, the Canadian city of Windsor is south of Detroit.",
    },
  },
  'en:b2:13': {
    boss: { name: "Mike, o fã de hóquei e dono do apartamento", icon: "🏒", about: "Torce pelo time de hóquei da cidade há quarenta anos, aos berros, no estádio e fora dele, e aluga um quarto do apartamento dele para viajantes. Só deixa seguir viagem quem debate hóquei com ele em inglês e reclama do quarto com educação, mesmo quando ele grita." },
    curiosity: {
      pt: "Concluída em 1976, a CN Tower tem 553 metros e foi por décadas a estrutura mais alta do mundo. No EdgeWalk, os visitantes andam do lado de fora, a 356 metros do chão, presos por cordas. Quase metade dos moradores de Toronto nasceu em outro país, e no inverno dá para andar quilômetros por passagens subterrâneas cheias de lojas. O time de hóquei da cidade não ganha a taça desde 1967.",
      en: "Finished in 1976, the CN Tower is 553 meters tall and was the tallest structure in the world for decades. On the EdgeWalk, visitors walk outside, 356 meters above the ground, tied to ropes. Almost half of Toronto’s people were born in another country, and in winter you can walk for kilometers through underground walkways full of shops. The city’s hockey team hasn’t won the cup since 1967.",
    },
  },
  'en:b2:14': {
    boss: { name: "Blaze, o dublê radical", icon: "🛢️", about: "Ex-dublê de cinema, comanda um passeio de lancha radical no rio e sonha em descer as cataratas num barril. Só deixa seguir viagem quem debate com ele em inglês sobre coragem e loucura e reclama do passeio sem perder a calma." },
    curiosity: {
      pt: "As Cataratas do Niágara ficam na fronteira entre o Canadá e os Estados Unidos, e a maior queda tem o formato de uma ferradura. Em 1859, um equilibrista atravessou o desfiladeiro numa corda bamba e, em 1901, uma professora de 63 anos foi a primeira pessoa a descer as cataratas num barril e sobreviver. Hoje, as acrobacias são proibidas, e parte da água é desviada para usinas que geram eletricidade. Perto dali, as uvas congelam no pé para virar vinho do gelo.",
      en: "Niagara Falls is on the border between Canada and the United States, and the biggest waterfall has the shape of a horseshoe. In 1859, a tightrope walker crossed the gorge and, in 1901, a 63-year-old teacher became the first person to go over the falls in a barrel and survive. Today, stunts are against the law, and part of the water goes to power plants that make electricity. Nearby, grapes freeze on the vine to become icewine.",
    },
  },
  'en:b2:15': {
    boss: { name: "Gérard, o servidor público bilíngue", icon: "🏛️", about: "Trabalha há trinta anos numa repartição federal e segue cada regra ao pé da letra, em inglês e em francês. Só deixa seguir viagem quem debate com ele em inglês sobre línguas obrigatórias e resolve a papelada sem perder a paciência." },
    curiosity: {
      pt: "Ottawa é a capital do Canadá, e no alto de um morro sobre o rio ficam os prédios do Parlamento. Desde 1969, o inglês e o francês são as línguas oficiais do governo, e tudo aqui aparece nas duas. No inverno, o Canal Rideau congela e vira uma pista de patinação de quase oito quilômetros. Em 1945, a Holanda mandou cem mil bulbos de tulipa para agradecer aos soldados canadenses que ajudaram a libertar o país, e o presente se repete todo ano.",
      en: "Ottawa is the capital of Canada, and the Parliament buildings stand on a hill over the river. Since 1969, English and French have been the official languages of the government, and everything here appears in both. In winter, the Rideau Canal freezes and becomes a skating rink almost eight kilometers long. In 1945, the Netherlands sent a hundred thousand tulip bulbs to thank the Canadian soldiers who helped free the country, and the gift arrives again every year.",
    },
  },
  'en:b2:16': {
    boss: { name: "Sylvie, a dona do clube de comédia", icon: "🎤", about: "Comediante há vinte anos e dona de um pequeno clube de comédia, acha que dá para fazer piada com tudo. Só deixa seguir viagem quem debate com ela em inglês sobre os limites do humor e reclama do show sem perder o bom humor." },
    curiosity: {
      pt: "Montreal é a maior cidade de Quebec, a província de língua francesa do Canadá. Os bagels daqui são cozidos em água com mel e assados em forno a lenha, e a poutine, de batata frita, queijo coalho e molho de carne, nasceu na província nos anos 1950. A cidade recebe um dos maiores festivais de comédia do mundo desde 1983, e um circo sem animais criado em Quebec conquistou o planeta. Em 1995, a província votou se viraria um país, e o “não” venceu por cerca de um por cento.",
      en: "Montreal is the largest city in Quebec, Canada’s French-speaking province. Its bagels are boiled in honey water and baked in wood ovens, and poutine, made with fries, cheese curds and gravy, was born in the province in the 1950s. The city has hosted one of the world’s biggest comedy festivals since 1983, and a circus without animals created in Quebec has conquered the planet. In 1995, the province voted on becoming a country, and “no” won by about one percent.",
    },
  },
  'en:b2:17': {
    boss: { name: "Marcel, o guia vestido de soldado", icon: "💂", about: "Guia passeios pelas muralhas vestido de soldado francês de 1759 e acha que a cidade velha virou um parque de turistas. Só deixa seguir viagem quem debate com ele em inglês sobre o turismo e reclama da noite no hotel de gelo sem perder a calma." },
    curiosity: {
      pt: "Fundada em 1608 por exploradores franceses, Quebec é a única cidade ao norte do México que ainda tem as muralhas inteiras. Em 1759, na Planície de Abraão, os britânicos venceram os franceses numa batalha de cerca de quinze minutos, e os dois generais morreram. O lema da província, \"Je me souviens\" (\"Eu me lembro\"), aparece nas placas dos carros. No inverno, a cidade faz um dos maiores carnavais de neve do mundo, e perto dali um hotel inteiro é construído de gelo a cada ano.",
      en: "Founded in 1608 by French explorers, Quebec is the only city north of Mexico that still has all its walls. In 1759, on the Plains of Abraham, the British beat the French in a battle of about fifteen minutes, and both generals died. The province’s motto, \"Je me souviens\" (\"I remember\"), appears on car plates. In winter, the city holds one of the biggest snow carnivals in the world, and nearby a whole hotel is built of ice every year.",
    },
  },
  'en:b2:18': {
    boss: { name: "Professor Bradford, o professor aposentado", icon: "🧑‍🏫", about: "Deu aula de história numa universidade famosa por quarenta anos e acha que todo mundo precisa estudar numa faculdade de ponta. Só deixa seguir viagem quem debate com ele em inglês se a universidade vale o que custa e reclama do quarto alugado sem levar sermão." },
    curiosity: {
      pt: "Boston tem a universidade mais antiga dos Estados Unidos, fundada em 1636, e mais de 30 faculdades na região, com centenas de milhares de estudantes. Em 1773, colonos disfarçados jogaram 342 caixas de chá no porto em protesto contra os impostos britânicos, a famosa Festa do Chá. Uma linha vermelha de quatro quilômetros no chão, a Trilha da Liberdade, liga 16 lugares históricos. A maratona da cidade, disputada desde 1897, é a maratona anual mais antiga do mundo.",
      en: "Boston has the oldest university in the United States, founded in 1636, and more than 30 colleges in the area, with hundreds of thousands of students. In 1773, colonists in disguise threw 342 chests of tea into the harbor to protest British taxes: the famous Tea Party. A four-kilometer red line on the ground, the Freedom Trail, connects 16 historic places. The city’s marathon, run since 1897, is the oldest annual marathon in the world.",
    },
  },
  'en:b2:19': {
    boss: { name: "Madame Zora, a cartomante", icon: "🔮", about: "Lê cartas de tarô numa lojinha cheia de velas e jura que os astros decidem tudo. Só deixa seguir viagem quem debate com ela em inglês sobre ciência e superstição e reclama do passeio de fantasmas sem perder a cabeça." },
    curiosity: {
      pt: "Em 1692, na vila de Salem, algumas meninas começaram a ter ataques estranhos, e logo os moradores acharam que era bruxaria. Mais de 150 pessoas foram acusadas, e 20 foram executadas, quase todas sem nenhuma prova além de sonhos e visões. Anos depois, o próprio governo pediu desculpas e indenizou as famílias. Hoje Salem abraça a fama: em outubro, o Halloween dura o mês inteiro, e as ruas se enchem de lojas de tarô, poções e passeios de fantasmas.",
      en: "In 1692, in the village of Salem, some girls began to have strange fits, and soon the people thought it was witchcraft. More than 150 people were accused, and 20 were executed, almost all without any proof except dreams and visions. Years later, the government itself apologized and paid the families. Today Salem embraces its fame: in October, Halloween lasts the whole month, and the streets fill with tarot shops, potions and ghost tours.",
    },
  },
  'en:b2:20': {
    boss: { name: "Capitão Ed, o pescador de lagosta", icon: "⚓", about: "Pesca lagosta há quarenta anos e fica vermelho de raiva quando fala das focas que voltaram às praias: acha que elas estão acabando com o peixe. Só deixa seguir viagem quem debate com ele em inglês sobre pesca e proteção dos animais e reclama do passeio de baleias sem afundar a conversa." },
    curiosity: {
      pt: "Cape Cod é um braço de areia em forma de anzol que entra uns cem quilômetros no Atlântico. Em 1620, os peregrinos do navio Mayflower desembarcaram primeiro na ponta do cabo, antes de seguir para Plymouth. O mar come as falésias sem parar, e um dos faróis teve de ser arrastado para trás para não cair. As focas, quase extintas na região, voltaram aos milhares depois de serem protegidas em 1972, e com elas vieram os tubarões-brancos.",
      en: "Cape Cod is a hook-shaped arm of sand that reaches about a hundred kilometers into the Atlantic. In 1620, the Pilgrims on the Mayflower landed first at the tip of the cape, before going on to Plymouth. The sea eats the cliffs without stopping, and one of the lighthouses had to be moved back so it wouldn’t fall. Seals, almost gone from the region, came back in the thousands after they were protected in 1972, and great white sharks came with them.",
    },
  },
  'en:b2:21': {
    boss: { name: "Frank, o guia vestido de Benjamin Franklin", icon: "🪁", about: "Faz passeios a pé de peruca e oculinhos e nunca sai do personagem. Só deixa seguir viagem quem debate com ele em inglês sobre quem pode votar e negocia o prejuízo depois que o motorhome foi parar no pátio por culpa dele." },
    curiosity: {
      pt: "Foi no Independence Hall, na Filadélfia, que as colônias assinaram a Declaração de Independência em 1776 e escreveram a Constituição em 1787, de janelas fechadas em pleno verão. A cidade foi a capital do país de 1790 a 1800. O Sino da Liberdade rachou cedo, e a rachadura aumentou de vez em 1846, quando tocou no aniversário de George Washington; desde então, ninguém mais toca o sino. O nome Filadélfia vem do grego e quer dizer “amor fraterno”.",
      en: "It was in Independence Hall, in Philadelphia, that the colonies signed the Declaration of Independence in 1776 and wrote the Constitution in 1787, with the windows closed in the middle of summer. The city was the country’s capital from 1790 to 1800. The Liberty Bell cracked early, and the crack got much bigger in 1846, when it rang for George Washington’s birthday; since then, nobody rings it. The name Philadelphia comes from Greek and means “brotherly love.”",
    },
  },
  'en:b2:22': {
    boss: { name: "Senador Bob Harlan, há 36 anos no cargo", icon: "🎙️", about: "Está no Senado há trinta e seis anos e vai se candidatar de novo. Só deixa seguir viagem quem debate com ele em inglês sobre limite de mandatos e negocia uma compensação depois que a comitiva dele prendeu o motorhome por duas horas." },
    curiosity: {
      pt: "Washington foi planejada do zero para ser a capital e não pertence a nenhum estado: é um distrito federal, como Brasília. Por lei, nenhum prédio da cidade pode ser muito mais alto que a largura da rua em frente, por isso o obelisco do Monumento a Washington e a cúpula do Capitólio dominam o horizonte. As cerejeiras em volta do lago foram presente da cidade de Tóquio em 1912. Os museus do Smithsonian, mais de uma dúzia só no National Mall, têm entrada gratuita.",
      en: "Washington was planned from scratch to be the capital, and it belongs to no state: it is a federal district, like Brasília. By law, no building in the city can be much taller than the width of the street in front of it, so the obelisk of the Washington Monument and the dome of the Capitol rule the skyline. The cherry trees around the water were a gift from the city of Tokyo in 1912. The Smithsonian museums, more than a dozen on the National Mall alone, are free to enter.",
    },
  },
  'en:b2:23': {
    boss: { name: "Preston Whitmore, o corretor de imóveis de luxo", icon: "🏡", about: "Vende e aluga mansões de praia para milionários e acha que a areia na frente delas devia ser só dos clientes. Só deixa seguir viagem quem debate com ele em inglês sobre quem é dono da praia e pechincha o aluguel de uma casa que não era nada como nas fotos." },
    curiosity: {
      pt: "Os Hamptons são um conjunto de vilas na ponta leste de Long Island, a umas duas ou três horas de Nova York. Começaram como vilas de agricultores e pescadores no século 17 e, no fim do século 19, viraram o refúgio de verão das famílias ricas da cidade. Hoje, muitas casas custam dezenas de milhões de dólares e ficam escondidas atrás de cercas vivas de vários metros de altura. No verão, a estrada fica tão cheia que muita gente chega de helicóptero.",
      en: "The Hamptons are a group of villages at the eastern end of Long Island, about two or three hours from New York. They began as farming and fishing villages in the 1600s, and at the end of the 1800s they became the summer getaway of the city’s rich families. Today, many houses cost tens of millions of dollars and hide behind hedges several meters tall. In summer, the road gets so busy that many people arrive by helicopter.",
    },
  },
  'en:b2:24': {
    boss: { name: "Marco, o dono da pizzaria há 40 anos", icon: "🍕", about: "Faz pizza na mesma esquina há quarenta anos e não se conforma com o bairro que mudou. Só deixa seguir viagem quem debate com ele em inglês sobre a gentrificação e pechincha o toca-discos que ele vende na feira de domingo." },
    curiosity: {
      pt: "Até 1898, o Brooklyn era uma cidade separada, uma das maiores dos Estados Unidos; depois virou um dos cinco distritos de Nova York. A Ponte do Brooklyn, aberta em 1883, foi a maior ponte suspensa do mundo e a primeira presa por cabos de aço. Quando o engenheiro ficou doente, foi a esposa dele, Emily Roebling, quem levou as ordens para a obra, e ela foi a primeira a atravessar a ponte na inauguração. Se fosse uma cidade, o Brooklyn ainda estaria entre as maiores do país.",
      en: "Until 1898, Brooklyn was a separate city, one of the biggest in the United States; then it became one of the five boroughs of New York. The Brooklyn Bridge, opened in 1883, was the longest suspension bridge in the world and the first held by steel cables. When the engineer got sick, his wife, Emily Roebling, carried his orders to the builders, and she was the first to cross the bridge on opening day. If it were a city, Brooklyn would still be one of the largest in the country.",
    },
  },
  'en:b2:25': {
    boss: { name: "Inspetor Walsh, o ator de Ellis Island", icon: "📋", about: "Ator que se veste de inspetor de imigração de 1900 e não sai do personagem. Só deixa seguir viagem quem debate com ele em inglês se o imigrante precisa falar inglês perfeito para virar cidadão e resolve o ingresso da coroa que sumiu do sistema." },
    curiosity: {
      pt: "A Estátua da Liberdade foi um presente da França para os Estados Unidos, inaugurado em 1886. O escultor foi Frédéric Bartholdi, e a estrutura de ferro por dentro foi projetada por Gustave Eiffel, o mesmo da torre de Paris. Ela chegou de navio em 350 peças, dentro de 214 caixas. No começo era da cor de uma moeda nova de cobre; em uns trinta anos, o cobre oxidou e ficou verde. Ao lado fica Ellis Island, por onde passaram cerca de 12 milhões de imigrantes entre 1892 e 1954.",
      en: "The Statue of Liberty was a gift from France to the United States, opened in 1886. The sculptor was Frédéric Bartholdi, and the iron frame inside was designed by Gustave Eiffel, the same man who built the tower in Paris. It arrived by ship in 350 pieces, inside 214 boxes. At first it was the color of a new copper penny; in about thirty years, the copper oxidized and turned green. Next to it is Ellis Island, where about 12 million immigrants arrived between 1892 and 1954.",
    },
  },
  'en:b2:26': {
    boss: { name: "Seamus, o cocheiro das charretes", icon: "🐴", about: "Conduz charrete no Central Park há quarenta anos com o cavalo Murphy e defende a tradição com unhas e dentes. Só deixa seguir viagem quem debate com ele em inglês se cavalos devem trabalhar no trânsito da cidade e negocia depois que o Murphy come o seu piquenique." },
    curiosity: {
      pt: "O Central Park parece natural, mas foi todo planejado: os projetistas Frederick Law Olmsted e Calvert Vaux venceram um concurso em 1858, e as obras moveram milhões de carroças de terra e pedra. Todos os lagos são artificiais. O parque tem 341 hectares, maior que o principado de Mônaco, e recebe cerca de 42 milhões de visitas por ano. Nos anos 1970, estava abandonado; desde 1980, uma entidade sem fins lucrativos cuida dele junto com a prefeitura.",
      en: "Central Park looks natural, but it was all planned: the designers Frederick Law Olmsted and Calvert Vaux won a competition in 1858, and the work moved millions of cartloads of earth and stone. All the lakes are man-made. The park covers 341 hectares, bigger than the country of Monaco, and gets about 42 million visits a year. In the 1970s, it was abandoned; since 1980, a nonprofit group has taken care of it together with the city.",
    },
  },
  'en:b2:27': {
    boss: { name: "Vivienne, a gerente da bilheteria", icon: "🎟️", about: "Foi atriz da Broadway por trinta anos e continua dramática como no palco. Hoje cuida da bilheteria, onde acha que cada ingresso vale cada centavo. Só deixa seguir viagem quem debate com ela em inglês sobre o preço do teatro e negocia um lugar melhor numa noite de pilastra na frente e estrela substituída." },
    curiosity: {
      pt: "A Broadway é uma avenida que atravessa Manhattan inteira, mas “ir à Broadway” quer dizer ver um dos 41 teatros grandes do Theater District, perto da Times Square, todos com 500 lugares ou mais. A rua ganhou o apelido de Great White Way por ter sido uma das primeiras dos Estados Unidos iluminadas com luz elétrica. O espetáculo há mais tempo em cartaz é O Fantasma da Ópera, com mais de 13 mil apresentações entre 1988 e 2023. Para ver um ensaio de verdade, os teatros vendem ingressos baratos em sorteios no dia.",
      en: "Broadway is an avenue that crosses all of Manhattan, but “going to Broadway” means seeing a show in one of the 41 big theaters of the Theater District, near Times Square, each with 500 seats or more. The street got the nickname Great White Way because it was one of the first in the United States lit by electric light. The longest-running show is The Phantom of the Opera, with more than 13,000 performances between 1988 and 2023. Many theaters sell cheap tickets in lotteries on the day of the show.",
    },
  },
  'en:b2:28': {
    boss: { name: "Gordon Price, o corretor da bolsa", icon: "💼", about: "Corretor de terno brilhante, vive com dois telefones na orelha e entra em pânico a cada queda da bolsa, mas jura ter sempre uma ação que não tem como perder. Só deixa seguir viagem quem debate com ele em inglês sobre arriscar tudo numa ação só e negocia o dinheiro de volta quando a ação “garantida” despenca." },
    curiosity: {
      pt: "Wall Street tem esse nome por causa de um muro de madeira que os colonos holandeses ergueram ali nos anos 1600, quando Nova York ainda se chamava Nova Amsterdã. Em 1792, 24 corretores assinaram um acordo debaixo de uma árvore na rua, o começo da Bolsa de Valores de Nova York. O famoso touro de bronze, o Charging Bull, foi deixado ali sem permissão por um artista em 1989, como presente à cidade, e acabou ficando. O touro simboliza o mercado em alta.",
      en: "Wall Street got its name from a wooden wall that Dutch settlers built there in the 1600s, when New York was still called New Amsterdam. In 1792, 24 brokers signed an agreement under a tree on the street, the beginning of the New York Stock Exchange. The famous bronze bull, the Charging Bull, was left there without permission by an artist in 1989, as a gift to the city, and it stayed. The bull is a symbol of a rising market.",
    },
  },
  'en:b2:29': {
    boss: { name: "Rico, o artista de rua da Times Square", icon: "🎤", about: "Canta e dança na mesma esquina há vinte anos e acha os telões a coisa mais linda do mundo. Só deixa seguir viagem quem debate com ele em inglês se os anúncios devem ficar acesos a noite toda e pechincha o preço da foto que ele tirou com você." },
    curiosity: {
      pt: "Até 1904, a praça se chamava Longacre Square. Ela mudou de nome quando o jornal The New York Times construiu ali a sua sede, e o dono comemorou a mudança com fogos no Réveillon. Em 1907, os fogos foram proibidos, e no lugar deles apareceu a bola que desce do alto do prédio à meia-noite, uma tradição que já passou de cem anos. Hoje, cerca de 330 mil pessoas passam pela praça num dia comum, e os prédios são obrigados por lei a ter telões e letreiros luminosos.",
      en: "Until 1904, the square was called Longacre Square. It got its new name when The New York Times built its headquarters there, and the owner celebrated with fireworks on New Year’s Eve. In 1907, fireworks were banned, and in their place came the ball that drops from the top of the building at midnight, a tradition that is now more than a hundred years old. Today, about 330,000 people walk through the square on a normal day, and the law says the buildings must have bright screens and signs.",
    },
  },
  'en:b2:30': {
    boss: { name: "Joe, o ascensorista há 50 anos", icon: "🏙️", about: "Opera um elevador do Empire State Building há cinquenta anos e já ouviu todas as línguas do mundo. Só leva ao topo de Nova York quem debate com ele em inglês se adulto aprende língua nova, negocia o mirante fechado antes da tempestade e conta, ao pôr do sol, a viagem inteira do B2." },
    curiosity: {
      pt: "O Empire State Building foi construído em apenas 410 dias, entre 1930 e 1931, no meio da Grande Depressão, num ritmo de até quatro andares por semana. Com 102 andares e 443 metros contando a antena, foi o prédio mais alto do mundo por quase 40 anos. O mastro do topo foi pensado para dirigíveis atracarem, mas o vento forte nunca deixou. Hoje, os raios atingem o prédio cerca de 20 vezes por ano, e as luzes do topo mudam de cor para marcar datas e comemorações.",
      en: "The Empire State Building was built in only 410 days, between 1930 and 1931, in the middle of the Great Depression, at a speed of up to four floors a week. With 102 floors and 443 meters including the antenna, it was the tallest building in the world for almost 40 years. The mast at the top was planned for airships to dock, but the strong wind never let them. Today, lightning hits the building about 20 times a year, and the lights at the top change color to mark holidays and celebrations.",
    },
  },
}
