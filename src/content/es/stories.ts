import type { Cefr } from '../types.ts'
import type { CityStory } from '../en/stories.ts'

// The characters of the Spanish trip, all different from the English ones.

export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Agente Graciela, da aduana uruguaia', about: 'Antes de o motorhome embarcar no rio da Prata, ela confere a bagagem e todo o espanhol que você aprendeu no Brasil, no Paraguai e no Uruguai.' },
  A2: { name: 'Fiscal Wayra, da aduana do Peru', about: 'Na saída para o Equador, abre a mala e o caderno: quer ver por escrito todo o espanhol do trecho, da Argentina a Nazca.' },
  B1: { name: 'Capitão Evaristo, do porto de Veracruz', about: 'Ninguém sobe no navio para a Espanha sem a prova dele: todo o espanhol do trecho, do Equador ao México.' },
  B2: { name: 'Dona Leocádia, guardiã da porta de Toledo', about: 'Carimba o último visto da viagem. Antes, confere por escrito todo o espanhol da Espanha, de Tenerife a Toledo.' },
}

export const FINAL_BOSS = {
  icon: '🐴',
  name: 'Dom Quixote e Sancho Pança, de La Mancha',
  about: 'O cavaleiro e o escudeiro esperam ao lado dos moinhos. Dom Quixote jura que você é um gigante; para convencê-lo, só respondendo a tudo o que a viagem ensinou, do Brasil a Toledo.',
}

export const STORIES: Record<string, CityStory> = {
  'es:a1:01': {
    boss: { name: 'Seu Ramiro, da banca de jornal', icon: '🧔🏽', about: 'Uruguaio que mora no bairro há 40 anos, ele guarda o último mapa da América do Sul. Só entrega a quem contar, em espanhol, para onde vai.' },
    curiosity: {
      pt: 'Cerca de nove em cada dez palavras do espanhol têm uma parente no português. O desafio está nas que enganam: em espanhol, "exquisito" é delicioso, "vaso" é copo e "apellido" é sobrenome.',
      es: 'Unas nueve de cada diez palabras del español tienen una pariente en portugués. El reto está en las que engañan: "exquisito" en español es delicioso, "vaso" es "copo" y "apellido" es "sobrenome".',
    },
  },
  'es:a1:02': {
    boss: { name: 'Mestre Getúlio, do bugue', icon: '👨🏽‍🌾', about: 'Dirige na areia de olhos fechados e só leva para ver o pôr do sol quem conversa em espanhol com os turistas argentinos do banco de trás.' },
    curiosity: {
      pt: 'As ruas de Jericoacoara são de areia. Por volta de julho, o pôr do sol se alinha com o buraco da Pedra Furada, e muita gente caminha até lá para ver o sol dentro da pedra.',
      es: 'Las calles de Jericoacoara son de arena. Alrededor de julio, la puesta de sol se alinea con el agujero de la Pedra Furada, y mucha gente camina hasta allí para ver el sol dentro de la piedra.',
    },
  },
  'es:a1:03': {
    boss: { name: 'Mestra Lindalva, dos bonecos gigantes', icon: '👩🏾‍🎨', about: 'Faz bonecos de três metros no alto da ladeira. Este ano criou um que só fala espanhol, e você precisa responder a tudo o que ele pergunta.' },
    curiosity: {
      pt: 'No carnaval de Olinda desfilam bonecos gigantes. O mais famoso, o Homem da Meia-Noite, sai à rua à meia-noite desde os anos 1930. O centro histórico é Patrimônio Mundial da UNESCO desde 1982.',
      es: 'En el carnaval de Olinda desfilan muñecos gigantes. El más famoso, el Hombre de la Medianoche, sale a la calle a medianoche desde los años treinta. El centro histórico es Patrimonio Mundial de la UNESCO desde 1982.',
    },
  },
  'es:a1:04': {
    boss: { name: 'Doutora Iracema, do cerimonial', icon: '👩🏽‍💼', about: 'Recebe presidentes de vinte países que falam espanhol e não aceita gafe. Só carimba o seu convite se você souber perguntar, pedir e responder.' },
    curiosity: {
      pt: 'Brasília foi construída em menos de quatro anos e inaugurada em 21 de abril de 1960. Vista de cima, parece um avião. A catedral tem 16 colunas curvas, e a cidade é Patrimônio Mundial da UNESCO desde 1987.',
      es: 'Brasilia se construyó en menos de cuatro años y se inauguró el 21 de abril de 1960. Vista desde arriba, parece un avión. La catedral tiene 16 columnas curvas, y la ciudad es Patrimonio Mundial de la UNESCO desde 1987.',
    },
  },
  'es:a1:05': {
    boss: { name: 'Seu Quirino, do saveiro', icon: '👨🏿‍✈️', about: 'Espera a maré subir para soltar as cordas do barco. Leva um livro em espanhol no convés e só zarpa depois que você ler e contar a história.' },
    curiosity: {
      pt: 'Na maré alta, o mar entra em algumas ruas do centro histórico de Paraty e as deixa como espelhos. As pedras irregulares do calçamento são chamadas de "pé de moleque". Desde 2019, a cidade é Patrimônio Mundial da UNESCO.',
      es: 'Con la marea alta, el mar entra en algunas calles del centro histórico de Paraty y las deja como espejos. Las piedras irregulares del suelo se llaman "pé de moleque". Desde 2019, la ciudad es Patrimonio Mundial de la UNESCO.',
    },
  },
  'es:a1:06': {
    boss: { name: 'Dona Hildegard, da fábrica de chocolate', icon: '👩🏼‍🍳', about: 'Só abre o tacho de chocolate quente para quem descreve, em espanhol, tudo o que há na cozinha dela. Os turistas argentinos já aprenderam.' },
    curiosity: {
      pt: 'Gramado recebe um dos festivais de cinema mais conhecidos do Brasil, criado em 1973. O prêmio é o Kikito, um bonequinho sorridente.',
      es: 'Gramado recibe uno de los festivales de cine más conocidos de Brasil, creado en 1973. El premio es el Kikito, un muñequito sonriente.',
    },
  },
  'es:a1:07': {
    boss: { name: 'Don Epifanio, do posto da fronteira', icon: '👨🏽‍✈️', about: 'Carimba passaportes há trinta anos e cumprimenta em guarani antes de perguntar em espanhol. Quer saber de onde você vem, para onde vai e o que leva na mala.' },
    curiosity: {
      pt: 'O Paraguai tem duas línguas oficiais, o espanhol e o guarani, e muita gente mistura as duas na mesma frase. Essa mistura até ganhou nome: jopará.',
      es: 'Paraguay tiene dos lenguas oficiales, el español y el guaraní, y mucha gente mezcla las dos en la misma frase. Esa mezcla hasta tiene nombre: yopará.',
    },
  },
  'es:a1:08': {
    boss: { name: 'Profesora Ñeca, das ruínas de Trinidad', icon: '👩🏽‍🏫', about: 'Conta a história de cada pedra das missões como se tivesse estado lá. No fim da visita, faz perguntas, e ninguém sai sem responder.' },
    curiosity: {
      pt: 'As ruínas jesuíticas de Trinidad são Patrimônio Mundial da UNESCO desde 1993. Nas paredes da igreja há anjos esculpidos em pedra tocando instrumentos musicais.',
      es: 'Las ruinas jesuíticas de Trinidad son Patrimonio Mundial de la UNESCO desde 1993. En las paredes de la iglesia hay ángeles esculpidos en piedra que tocan instrumentos musicales.',
    },
  },
  'es:a1:09': {
    boss: { name: 'Don Wilmar, das termas', icon: '🧖🏼‍♂️', about: 'Passa o dia de molho na água quente e conhece todas as dores dos visitantes. Só empresta a toalha a quem explicar direitinho onde dói.' },
    curiosity: {
      pt: 'A água quente das termas de Salto vem do Aquífero Guarani, que fica embaixo de quatro países: Brasil, Argentina, Paraguai e Uruguai. Dois craques nasceram na cidade: Luis Suárez e Edinson Cavani.',
      es: 'El agua caliente de las termas de Salto viene del Acuífero Guaraní, que está debajo de cuatro países: Brasil, Argentina, Paraguay y Uruguay. Dos cracks nacieron en la ciudad: Luis Suárez y Edinson Cavani.',
    },
  },
  'es:a1:10': {
    boss: { name: 'Madame Ivonne, da butique', icon: '🕶️', about: 'Vende chapéus de sol a preço de carro e não aceita gaguejo. Se você souber escolher, perguntar o preço e pechinchar, ela faz desconto.' },
    curiosity: {
      pt: 'La Mano, a escultura dos cinco dedos que saem da areia, foi feita em 1982 pelo artista chileno Mario Irarrázabal. Há outra mão dele no deserto do Atacama.',
      es: 'La Mano, la escultura de los cinco dedos que salen de la arena, la hizo en 1982 el artista chileno Mario Irarrázabal. Hay otra mano suya en el desierto de Atacama.',
    },
  },
  'es:a1:11': {
    boss: { name: 'Rubén, do tambor de candombe', icon: '🪘', about: 'Marca o ritmo na esquina e puxa conversa com todo mundo: futebol, notícias, vizinhos. Só deixa você entrar no desfile se der opinião em espanhol.' },
    curiosity: {
      pt: 'A primeira Copa do Mundo foi em Montevidéu, em 1930, e o Uruguai ganhou. O carnaval da cidade é considerado o mais longo do mundo: dura cerca de quarenta dias.',
      es: 'El primer Mundial de fútbol fue en Montevideo, en 1930, y lo ganó Uruguay. El carnaval de la ciudad se considera el más largo del mundo: dura unos cuarenta días.',
    },
  },
  'es:a1:12': {
    boss: { name: 'Dona Amparo, do farol', icon: '👵🏼', about: 'Acende o farol toda tarde e guarda as cartas de quem partiu para a Argentina. Antes de deixar você embarcar, quer ouvir uma despedida bem-feita.' },
    curiosity: {
      pt: 'Colônia do Sacramento foi fundada pelos portugueses em 1680 e trocou de mãos várias vezes entre Portugal e Espanha. O bairro histórico é Patrimônio Mundial da UNESCO desde 1995.',
      es: 'Colonia del Sacramento fue fundada por los portugueses en 1680 y cambió de manos varias veces entre Portugal y España. El barrio histórico es Patrimonio Mundial de la UNESCO desde 1995.',
    },
  },
  'es:a2:01': {
    boss: { name: 'Tía Norma, da milonga', icon: '🧉', about: 'Conhece todas as famílias da rua e cobra as novidades de quem chega. Passa o chimarrão e só para de perguntar quando você conta, no passado, como foi a viagem.' },
    curiosity: {
      pt: 'Em 27 de fevereiro de 1812, Manuel Belgrano levantou a bandeira argentina pela primeira vez, em Rosário. Também nasceram na cidade Che Guevara e Lionel Messi.',
      es: 'El 27 de febrero de 1812, Manuel Belgrano levantó la bandera argentina por primera vez, en Rosario. También nacieron en la ciudad el Che Guevara y Lionel Messi.',
    },
  },
  'es:a2:02': {
    boss: { name: 'Don Severo, maquinista do Trem das Nuvens', icon: '🚂', about: 'Leva o trem até as nuvens há tantos anos que cumprimenta os condores pelo nome. Só apita a partida depois de conferir se você entende todos os avisos da viagem.' },
    curiosity: {
      pt: 'O Trem das Nuvens passa pelo viaduto La Polvorilla, a mais de 4.200 metros de altitude. Com o ar tão fino, muitos passageiros mascam folhas de coca para evitar o mal-estar.',
      es: 'El Tren a las Nubes pasa por el viaducto La Polvorilla, a más de 4.200 metros de altitud. Con tan poco aire, muchos pasajeros mastican hojas de coca para evitar el malestar.',
    },
  },
  'es:a2:03': {
    boss: { name: 'Doña Pilar, da vinícola', icon: '🍷', about: 'Prova o vinho de olhos fechados e o espanhol de ouvidos bem abertos. Só enche a sua taça se você souber pedir, elogiar e descrever cada sabor.' },
    curiosity: {
      pt: 'O Aconcágua, em Mendoza, tem quase 7.000 metros e é a montanha mais alta das Américas. A uva Malbec, famosa na região, veio da França no século XIX.',
      es: 'El Aconcagua, en Mendoza, mide casi 7.000 metros y es la montaña más alta de América. La uva Malbec, famosa en la región, llegó de Francia en el siglo XIX.',
    },
  },
  'es:a2:04': {
    boss: { name: 'Capitana Marisol, do barco das baleias', icon: '🐋', about: 'Fala com as baleias por assobio e com os turistas em espanhol rápido. Ninguém sobe no barco sem saber descrever tudo o que nada, voa ou corre por ali.' },
    curiosity: {
      pt: 'Entre junho e dezembro, as baleias-francas vão à Península Valdés para ter os filhotes. O lugar é Patrimônio Mundial da UNESCO desde 1999.',
      es: 'Entre junio y diciembre, las ballenas francas van a la Península Valdés a tener sus crías. El lugar es Patrimonio Mundial de la UNESCO desde 1999.',
    },
  },
  'es:a2:05': {
    boss: { name: 'Don Fermín, guarda do velho presídio', icon: '🗝️', about: 'Ainda anda com as chaves no cinto, embora o presídio seja museu há muito tempo. Abre uma cela por resposta certa e conta a fuga mais famosa a quem acertar tudo.' },
    curiosity: {
      pt: 'Ushuaia teve um presídio até 1947. Os presos construíram um trenzinho para buscar lenha no bosque; hoje um trecho dele leva turistas e se chama Trem do Fim do Mundo.',
      es: 'Ushuaia tuvo un presidio hasta 1947. Los presos construyeron un trencito para buscar leña en el bosque; hoy una parte lleva turistas y se llama Tren del Fin del Mundo.',
    },
  },
  'es:a2:06': {
    boss: { name: 'Ignacia, guarda-parque das torres', icon: '🥾', about: 'Sobe a trilha das torres antes do café da manhã. Só libera o caminho para quem souber falar de corpo, mochila e esforço sem perder o fôlego.' },
    curiosity: {
      pt: 'Dizem que "Paine" significa "azul" na língua dos tehuelches, como a cor dos lagos do parque. O tempo muda tanto que é comum pegar sol, chuva e neve no mesmo dia.',
      es: 'Dicen que "Paine" significa "azul" en la lengua de los tehuelches, como el color de los lagos del parque. El tiempo cambia tanto que es normal tener sol, lluvia y nieve el mismo día.',
    },
  },
  'es:a2:07': {
    boss: { name: 'Lautaro, o muralista do morro', icon: '🎨', about: 'Pinta uma parede por semana e nunca assina. Promete pôr você no próximo mural se contar, em espanhol, uma história que mereça tinta.' },
    curiosity: {
      pt: 'O primeiro elevador de Valparaíso, o Concepción, funciona desde 1883. O bairro histórico é Patrimônio Mundial da UNESCO desde 2003, e o poeta Pablo Neruda teve uma casa na cidade.',
      es: 'El primer ascensor de Valparaíso, el Concepción, funciona desde 1883. El barrio histórico es Patrimonio Mundial de la UNESCO desde 2003, y el poeta Pablo Neruda tuvo una casa en la ciudad.',
    },
  },
  'es:a2:08': {
    boss: { name: 'Vaitea, contadora de lendas', icon: '🌺', about: 'Conversa com os moais ao pôr do sol e garante que eles respondem. Faz perguntas em espanhol e só acredita em quem sabe explicar a própria teoria.' },
    curiosity: {
      pt: 'A Ilha de Páscoa tem quase 900 moais. Muitos têm o corpo enterrado, e por isso parecem ser só cabeças. Na língua local, a ilha se chama Rapa Nui.',
      es: 'La Isla de Pascua tiene casi 900 moáis. Muchos tienen el cuerpo enterrado, y por eso parecen solo cabezas. En la lengua local, la isla se llama Rapa Nui.',
    },
  },
  'es:a2:09': {
    boss: { name: 'Doña Remedios, da feira', icon: '🎩', about: 'Vende de tudo na ladeira e fecha negócio até dentro do teleférico. Se você souber negociar, assinar e reclamar do imposto, ela trata você como sócio.' },
    curiosity: {
      pt: 'La Paz é a sede de governo mais alta do mundo, a cerca de 3.600 metros, mas a capital oficial da Bolívia é Sucre. O teleférico da cidade é transporte público desde 2014.',
      es: 'La Paz es la sede de gobierno más alta del mundo, a unos 3.600 metros, pero la capital oficial de Bolivia es Sucre. El teleférico de la ciudad es transporte público desde 2014.',
    },
  },
  'es:a2:10': {
    boss: { name: 'Don Inti, tecelão da Ilha do Sol', icon: '🧶', about: 'Tece um gorro por conversa e escolhe as cores pelo que ouve. Se você acertar tudo, o gorro sai com o desenho do seu motorhome.' },
    curiosity: {
      pt: 'O Titicaca fica a cerca de 3.800 metros de altitude, entre a Bolívia e o Peru. Segundo a lenda, foi das águas dele que saiu Manco Cápac, o primeiro inca.',
      es: 'El Titicaca está a unos 3.800 metros de altitud, entre Bolivia y Perú. Según la leyenda, de sus aguas salió Manco Cápac, el primer inca.',
    },
  },
  'es:a2:11': {
    boss: { name: 'Sor Clemencia, do mosteiro', icon: '🕯️', about: 'Vive em silêncio há anos e guardou todas as perguntas para hoje. Quer ouvir sobre amor, raiva, vergonha e perdão, e percebe na hora quando alguém mente.' },
    curiosity: {
      pt: 'Arequipa é chamada de "cidade branca" por causa do sillar, a pedra vulcânica das suas construções. O mosteiro de Santa Catalina é de 1579 e só abriu ao público em 1970.',
      es: 'A Arequipa la llaman "la ciudad blanca" por el sillar, la piedra volcánica de sus edificios. El monasterio de Santa Catalina es de 1579 y solo se abrió al público en 1970.',
    },
  },
  'es:a2:12': {
    boss: { name: 'Comandante Quispe, do aviãozinho', icon: '🛩️', about: 'Faz curva fechada em cima do beija-flor e pergunta em espanhol bem na hora em que o estômago sobe. É o último chefão antes da Aduana, e ele sabe disso.' },
    curiosity: {
      pt: 'As linhas de Nazca têm cerca de 2.000 anos e só se veem bem do alto. A matemática alemã Maria Reiche passou décadas estudando e protegendo os desenhos. São Patrimônio Mundial desde 1994.',
      es: 'Las líneas de Nazca tienen unos 2.000 años y solo se ven bien desde lo alto. La matemática alemana María Reiche pasó décadas estudiando y protegiendo los dibujos. Son Patrimonio Mundial desde 1994.',
    },
  },
  'es:b1:01': {
    boss: { name: 'Don Hernán, do relógio de sol', icon: '🧭', about: 'Mede tudo: a rua, a sombra e o tempo que você demora para responder. Fica com um pé em cada hemisfério e só sai da linha quando você acerta.' },
    curiosity: {
      pt: 'O monumento da Metade do Mundo fica a cerca de 240 metros da linha do Equador verdadeira, medida hoje com GPS. O centro histórico de Quito está na primeira lista do Patrimônio Mundial, de 1978.',
      es: 'El monumento de la Mitad del Mundo está a unos 240 metros de la verdadera línea ecuatorial, medida hoy con GPS. El centro histórico de Quito está en la primera lista del Patrimonio Mundial, de 1978.',
    },
  },
  'es:b1:02': {
    boss: { name: 'Doña Chela, da fazenda de café', icon: '☕', about: 'Acorda antes do galo e já colheu metade do cafezal quando você chega. Serve um café por resposta certa; na errada, manda você dar comida às galinhas.' },
    curiosity: {
      pt: 'A palma-de-cera do vale de Cocora é a árvore nacional da Colômbia e a palmeira mais alta do mundo: pode chegar a 60 metros.',
      es: 'La palma de cera del valle de Cocora es el árbol nacional de Colombia y la palma más alta del mundo: puede llegar a los 60 metros.',
    },
  },
  'es:b1:03': {
    boss: { name: 'Profesor Abelardo, do café dos debates', icon: '🗞️', about: 'Discorda por esporte. Diga qualquer coisa e ele pede três motivos, uma prova e a fonte. No fim paga o café de quem discutiu bem.' },
    curiosity: {
      pt: 'O Museu do Ouro de Bogotá tem a maior coleção de ouro pré-hispânico do mundo. A cidade fica a cerca de 2.600 metros de altitude.',
      es: 'El Museo del Oro de Bogotá tiene la mayor colección de oro prehispánico del mundo. La ciudad está a unos 2.600 metros de altitud.',
    },
  },
  'es:b1:04': {
    boss: { name: 'Yamile, rainha do carnaval', icon: '👑', about: 'Dança cumbia, dá entrevista e faz prova ao mesmo tempo, sem borrar a maquiagem. Quem errar entra no desfile de fantasia de marimonda.' },
    curiosity: {
      pt: 'O Carnaval de Barranquilla é Patrimônio Cultural Imaterial da Humanidade. O lema da festa é "Quien lo vive es quien lo goza". A cantora Shakira nasceu na cidade.',
      es: 'El Carnaval de Barranquilla es Patrimonio Cultural Inmaterial de la Humanidad. Su lema es "Quien lo vive es quien lo goza". La cantante Shakira nació en la ciudad.',
    },
  },
  'es:b1:05': {
    boss: { name: 'Capitán Tulio, da canoa', icon: '🛶', about: 'Conhece cada pedra do rio pelo nome e pelo barulho. Desliga o motor no meio da correnteza e só liga de novo quando você responde.' },
    curiosity: {
      pt: 'Com 979 metros, é a cachoeira mais alta do mundo. O nome vem de Jimmy Angel, aviador americano que pousou no alto dela em 1937. Os pemones a chamam de Kerepakupai Merú.',
      es: 'Con 979 metros, es la cascada más alta del mundo. Su nombre viene de Jimmy Angel, un aviador estadounidense que aterrizó en lo alto en 1937. Los pemones la llaman Kerepakupai Merú.',
    },
  },
  'es:b1:06': {
    boss: { name: 'Chucho, pescador de Los Roques', icon: '🎣', about: 'Diz que os peixes entendem espanhol melhor do que muito turista. Pergunta uma palavra a cada onda e deixa o almoço por sua conta.' },
    curiosity: {
      pt: 'O arquipélago é parque nacional desde 1972. Quase toda a população mora em uma só ilha, Gran Roque, onde as ruas são de areia.',
      es: 'El archipiélago es parque nacional desde 1972. Casi toda la población vive en una sola isla, Gran Roque, donde las calles son de arena.',
    },
  },
  'es:b1:07': {
    boss: { name: 'Sargento Maldonado, guarda do Morro', icon: '🏰', about: 'Vigia o mar há trinta anos e ainda espera os piratas. Para entrar no castelo, a senha é uma lista inteira de respostas certas.' },
    curiosity: {
      pt: 'O castelo de San Felipe del Morro começou a ser construído no século XVI e é Patrimônio Mundial desde 1983. A piña colada é a bebida oficial de Porto Rico desde 1978.',
      es: 'El castillo de San Felipe del Morro empezó a construirse en el siglo XVI y es Patrimonio Mundial desde 1983. La piña colada es la bebida oficial de Puerto Rico desde 1978.',
    },
  },
  'es:b1:08': {
    boss: { name: 'Señorita Altagracia, da recepção', icon: '🛎️', about: 'Resolve chuveiro frio, mala perdida e coração partido com o mesmo sorriso. Só entrega a chave do quarto a quem pedir direito.' },
    curiosity: {
      pt: 'O nome vem da palma cana, a palmeira comum na região. Antes do turismo, o lugar se chamava Punta Borrachón.',
      es: 'El nombre viene de la palma cana, muy común en la región. Antes del turismo, el lugar se llamaba Punta Borrachón.',
    },
  },
  'es:b1:09': {
    boss: { name: 'Padre Anselmo, da catedral', icon: '⛪', about: 'Toca o sino, joga dominó na praça e sabe cinco séculos de fofoca. Perdoa quase tudo, menos trocar o papa pela papa.' },
    curiosity: {
      pt: 'É a cidade mais antiga fundada por europeus na América que nunca deixou de ser habitada. A Zona Colonial é Patrimônio Mundial desde 1990.',
      es: 'Es la ciudad más antigua fundada por europeos en América que nunca dejó de estar habitada. La Zona Colonial es Patrimonio Mundial desde 1990.',
    },
  },
  'es:b1:10': {
    boss: { name: 'Maestro Eusebio, que conserta tudo', icon: '🔨', about: 'Já fez um ventilador com motor de máquina de lavar e uma antena com garfos. Se você errar, ele conserta a frase e devolve melhor do que era.' },
    curiosity: {
      pt: 'Trinidad foi fundada em 1514 e, com o Vale dos Engenhos, é Patrimônio Mundial desde 1988. A riqueza das casas veio do açúcar.',
      es: 'Trinidad fue fundada en 1514 y, con el Valle de los Ingenios, es Patrimonio Mundial desde 1988. La riqueza de sus casas vino del azúcar.',
    },
  },
  'es:b1:11': {
    boss: { name: 'Caridad, do trompete do Malecón', icon: '🎶', about: 'Toca quando o sol se põe e puxa conversa entre uma música e outra. Conta piada, segredo e boato, e quer que você responda no mesmo ritmo.' },
    curiosity: {
      pt: 'O Malecón começou a ser construído em 1901 e tem cerca de 8 quilômetros. Os carros americanos dos anos 1950 que ainda rodam na cidade são chamados de "almendrones".',
      es: 'El Malecón empezó a construirse en 1901 y mide unos 8 kilómetros. A los autos estadounidenses de los años 50 que todavía circulan los llaman "almendrones".',
    },
  },
  'es:b1:12': {
    boss: { name: 'Doctora Yaneth, do postinho flutuante', icon: '🩺', about: 'Atende de lancha, receita coco gelado e pergunta onde dói. Se você não souber dizer, ela aperta até descobrir.' },
    curiosity: {
      pt: 'A rãzinha vermelha de Bocas del Toro mede cerca de dois centímetros e é venenosa. Colombo passou por estas ilhas em 1502, na quarta e última viagem.',
      es: 'La ranita roja de Bocas del Toro mide unos dos centímetros y es venenosa. Colón pasó por estas islas en 1502, en su cuarto y último viaje.',
    },
  },
  'es:b1:13': {
    boss: { name: 'Don Nicanor, vizinho do vulcão', icon: '🌋', about: 'Mora ao pé do Concepción e sabe se vai chover pela dor no joelho. Já varreu cinza do telhado mais vezes do que contou.' },
    curiosity: {
      pt: 'Ometepe vem do náuatle: "ome" é dois e "tépetl" é montanha. O Concepción, de 1.610 metros, continua ativo. No lago vivem até tubarões, que chegam pelo rio San Juan.',
      es: 'Ometepe viene del náhuatl: "ome" es dos y "tépetl" es montaña. El Concepción, de 1.610 metros, sigue activo. En el lago viven hasta tiburones, que llegan por el río San Juan.',
    },
  },
  'es:b1:14': {
    boss: { name: 'Instrutora Nohelia, do mergulho', icon: '🐙', about: 'Fala com as mãos até fora d\'água. A prova dela tem três regras: respire, preste atenção e não toque no coral.' },
    curiosity: {
      pt: 'Roatán fica no Recife Mesoamericano, a segunda maior barreira de corais do mundo. O povo garífuna chegou à ilha em 1797 e vive em Punta Gorda até hoje.',
      es: 'Roatán está en el Arrecife Mesoamericano, la segunda barrera de coral más grande del mundo. El pueblo garífuna llegó a la isla en 1797 y vive en Punta Gorda hasta hoy.',
    },
  },
  'es:b1:15': {
    boss: { name: 'Doctora Ixchel, arqueóloga', icon: '🔎', about: 'Limpa uma pedra por dia com uma escova de dentes e não tem pressa nenhuma. Quer método, evidência e conclusão, nessa ordem.' },
    curiosity: {
      pt: 'A Escadaria dos Hieróglifos de Copán tem mais de 2.000 sinais e é o texto maia mais longo que se conhece. O sítio é Patrimônio Mundial desde 1980.',
      es: 'La Escalinata de los Jeroglíficos de Copán tiene más de 2.000 signos y es el texto maya más largo que se conoce. El sitio es Patrimonio Mundial desde 1980.',
    },
  },
  'es:b1:16': {
    boss: { name: 'Kike, campeão da praia', icon: '🏆', about: 'Tem dezesseis anos, três troféus e nenhuma paciência para desculpas. Cada erro seu vira um tombo na areia preta.' },
    curiosity: {
      pt: '"Tunco" é porco no espanhol de El Salvador: a praia tem esse nome por causa de uma pedra no mar. A areia é preta porque é de origem vulcânica.',
      es: '"Tunco" es cerdo en el español de El Salvador: la playa se llama así por una roca en el mar. La arena es negra porque es de origen volcánico.',
    },
  },
  'es:b1:17': {
    boss: { name: 'Maestra Consuelo, da escola do pátio', icon: '✏️', about: 'Corrige com lápis verde, porque diz que vermelho assusta. Já ensinou espanhol a gente de cem países e lembra do erro favorito de cada um.' },
    curiosity: {
      pt: 'Antigua foi a capital até os terremotos de 1773, quando a capital mudou de lugar. Na Semana Santa, as ruas ganham tapetes feitos de serragem colorida e flores.',
      es: 'Antigua fue la capital hasta los terremotos de 1773, cuando la capital cambió de lugar. En Semana Santa, las calles se cubren de alfombras de aserrín de colores y flores.',
    },
  },
  'es:b1:18': {
    boss: { name: 'Doña Micaela, tecelã do lago', icon: '🧵', about: 'Conta uma história em cada fio e cobra preço justo. Pechinche em espanhol correto e ela põe o seu nome no tecido.' },
    curiosity: {
      pt: 'O lago ocupa a cratera de um vulcão gigante que explodiu há mais de 80 mil anos. Tem mais de 300 metros de profundidade e é o mais fundo da América Central.',
      es: 'El lago ocupa el cráter de un volcán gigante que explotó hace más de 80 mil años. Tiene más de 300 metros de profundidad y es el más hondo de Centroamérica.',
    },
  },
  'es:b1:19': {
    boss: { name: 'Don Canek, guardião do calendário', icon: '🗓️', about: 'Sabe que dia da semana você nasceu sem fazer conta. Pergunta datas, somas e prazos enquanto a sombra desce a escada.' },
    curiosity: {
      pt: 'A pirâmide de Kukulcán tem 365 degraus, contando a plataforma do topo. Nos equinócios, a luz do sol forma uma serpente que parece descer a escada.',
      es: 'La pirámide de Kukulcán tiene 365 escalones, contando la plataforma de arriba. En los equinoccios, la luz del sol forma una serpiente que parece bajar la escalera.',
    },
  },
  'es:b1:20': {
    boss: { name: 'Doña Petrona, da barraca de milho', icon: '🌽', about: 'Mói o milho, mexe a panela e pergunta "¿con chile?" sem levantar os olhos. Quem erra ganha a pimenta mais ardida.' },
    curiosity: {
      pt: 'O nome homenageia Bartolomé de las Casas, bispo de Chiapas que defendeu os povos indígenas no século XVI. A cidade fica a cerca de 2.200 metros de altitude.',
      es: 'El nombre es un homenaje a Bartolomé de las Casas, obispo de Chiapas que defendió a los pueblos indígenas en el siglo XVI. La ciudad está a unos 2.200 metros de altitud.',
    },
  },
  'es:b1:21': {
    boss: { name: 'Catrina Eulalia, da festa dos mortos', icon: '💀', about: 'Caveira elegante, de chapéu com plumas e resposta para tudo. Não assusta ninguém, mas não deixa a festa acabar antes da última pergunta.' },
    curiosity: {
      pt: 'A tradição do Dia dos Mortos é Patrimônio Cultural Imaterial da Humanidade. A flor laranja dos altares é o cempasúchil, que guia os mortos até em casa.',
      es: 'La tradición del Día de Muertos es Patrimonio Cultural Inmaterial de la Humanidad. La flor naranja de los altares es el cempasúchil, que guía a los muertos hasta su casa.',
    },
  },
  'es:b1:22': {
    boss: { name: 'Don Chava, do mariachi', icon: '🎺', about: 'Canta de amor, traição e saudade sem desafinar. Se você errar a letra, ele recomeça a serenata debaixo da sua janela.' },
    curiosity: {
      pt: 'O mariachi, tradição de Jalisco e do oeste do México, é Patrimônio Cultural Imaterial desde 2011. A cidade de Tequila fica a cerca de 60 quilômetros de Guadalajara.',
      es: 'El mariachi, tradición de Jalisco y del occidente de México, es Patrimonio Cultural Inmaterial desde 2011. El pueblo de Tequila está a unos 60 kilómetros de Guadalajara.',
    },
  },
  'es:b1:23': {
    boss: { name: 'Ingeniera Refugio, da mina de prata', icon: '⛏️', about: 'Começou como operária e hoje dirige a mina. Negocia salário, prazo e orçamento, e só assina contrato com quem lê até o fim.' },
    curiosity: {
      pt: 'No Beco do Beijo, as sacadas ficam a menos de um metro uma da outra. O pintor Diego Rivera nasceu em Guanajuato em 1886.',
      es: 'En el Callejón del Beso, los balcones están a menos de un metro uno del otro. El pintor Diego Rivera nació en Guanajuato en 1886.',
    },
  },
  'es:b1:24': {
    boss: { name: 'Filósofa Citlali, do balão', icon: '🎈', about: 'Pensa melhor lá do alto. Responde toda pergunta com outra e só desce o balão quando você explica a causa, a consequência e o motivo.' },
    curiosity: {
      pt: 'Ninguém sabe ao certo quem fundou Teotihuacán. O nome foi dado pelos astecas, séculos depois, e quer dizer "o lugar onde nasceram os deuses". A Pirâmide do Sol tem cerca de 65 metros.',
      es: 'Nadie sabe con certeza quién fundó Teotihuacán. El nombre se lo dieron los mexicas, siglos después, y quiere decir "el lugar donde nacieron los dioses". La Pirámide del Sol mide unos 65 metros.',
    },
  },
  'es:b1:25': {
    boss: { name: 'Inspector Zaragoza, da biblioteca', icon: '🕵️', about: 'Investiga há vinte anos quem devolveu um livro com mancha de mole. Suspeita de todo mundo, inclusive de você.' },
    curiosity: {
      pt: 'A Biblioteca Palafoxiana foi fundada em 1646, com os livros do bispo Juan de Palafox. A UNESCO a incluiu no registro Memória do Mundo em 2005.',
      es: 'La Biblioteca Palafoxiana fue fundada en 1646, con los libros del obispo Juan de Palafox. La UNESCO la incluyó en el registro Memoria del Mundo en 2005.',
    },
  },
  'es:b1:26': {
    boss: { name: 'Doña Socorro, do café do porto', icon: '🥄', about: 'Serve o leite do alto, sem derramar uma gota, e conhece cada navio pelo apito. É a última conversa antes da Aduana, e ela não tem pressa.' },
    curiosity: {
      pt: 'Veracruz foi fundada em 1519 por Hernán Cortés. Nos cafés da cidade, bate-se com a colher no copo para pedir o leite do café lechero.',
      es: 'Veracruz fue fundada en 1519 por Hernán Cortés. En los cafés de la ciudad, se golpea el vaso con la cuchara para pedir la leche del café lechero.',
    },
  },
  'es:b2:01': {
    boss: { name: 'Vulcanóloga Yaiza, do Teide', icon: '🧪', about: 'Dorme com um sismógrafo na mesa de cabeceira. Só leva você à cratera se explicar direito o que é impacto, vapor e grieta.' },
    curiosity: {
      pt: 'O Teide tem 3.715 metros e é a montanha mais alta da Espanha. Tenerife é uma das sete ilhas principais das Canárias, um arquipélago mais perto da África do que da Península.',
      es: 'El Teide mide 3.715 metros y es la montaña más alta de España. Tenerife es una de las siete islas principales de Canarias, un archipiélago más cerca de África que de la Península.',
    },
  },
  'es:b2:02': {
    boss: { name: 'Don Ginés, dono dos camelos', icon: '🐫', about: 'Leva turistas pelo vulcão há quarenta anos e jura que já treinou astronauta. O camelo dele cospe em quem erra a concordância.' },
    curiosity: {
      pt: 'Em Lanzarote, a paisagem vulcânica é tão parecida com outros planetas que a Agência Espacial Europeia treina astronautas ali. O artista César Manrique ajudou a proteger a ilha.',
      es: 'El paisaje volcánico de Lanzarote se parece tanto a otros planetas que la Agencia Espacial Europea entrena allí a astronautas. El artista César Manrique ayudó a proteger la isla.',
    },
  },
  'es:b2:03': {
    boss: { name: 'Chano, da chirigota', icon: '🥸', about: 'Canta sobre tudo e perdoa pouco: quem demora a responder vira letra de carnaval. Quer rir com você, e um pouco de você.' },
    curiosity: {
      pt: 'Cádiz é considerada uma das cidades mais antigas da Europa Ocidental, fundada pelos fenícios. No carnaval, grupos chamados chirigotas cantam letras de humor sobre a atualidade.',
      es: 'Cádiz se considera una de las ciudades más antiguas de Europa Occidental, fundada por los fenicios. En su carnaval, grupos llamados chirigotas cantan letras de humor sobre la actualidad.',
    },
  },
  'es:b2:04': {
    boss: { name: 'Maestra Rocío, da escola de cavalos', icon: '🏇', about: 'Fala baixo com os cavalos e alto com os alunos. Só entrega a rédea a quem mostra calma, postura e um bom subjuntivo.' },
    curiosity: {
      pt: 'Jerez de la Frontera é famosa pelo vinho, pelos cavalos e pelo flamenco. A Real Escola Andaluza de Arte Equestre apresenta lá um espetáculo de cavalos com música.',
      es: 'Jerez de la Frontera es famosa por el vino, los caballos y el flamenco. La Real Escuela Andaluza del Arte Ecuestre presenta allí un espectáculo de caballos con música.',
    },
  },
  'es:b2:05': {
    boss: { name: 'Curro, o bandoleiro aposentado', icon: '🤠', about: 'Garante que largou a vida de assaltos e hoje só rouba sobremesas. Conhece cada barranco, cada esconderijo e cada desculpa.' },
    curiosity: {
      pt: 'A Ponte Nova de Ronda foi terminada em 1793 e tem 98 metros de altura sobre o desfiladeiro do Tajo. As serras da região foram famosas pelos bandoleiros no século XIX.',
      es: 'El Puente Nuevo de Ronda se terminó en 1793 y tiene 98 metros de altura sobre el Tajo. Las sierras de la zona fueron famosas por los bandoleros en el siglo XIX.',
    },
  },
  'es:b2:06': {
    boss: { name: 'Doña Macarena, da barraca da feira', icon: '👒', about: 'Recebe todo mundo como se fosse da família, mas repara em cada detalhe: a roupa, os modos e a hora em que você chegou.' },
    curiosity: {
      pt: 'A Praça da Espanha de Sevilha foi feita para a Exposição Ibero-Americana de 1929 e tem um banco de azulejos para cada província. Na Feira de Abril, as barracas se chamam casetas.',
      es: 'La Plaza de España de Sevilla se hizo para la Exposición Iberoamericana de 1929 y tiene un banco de azulejos para cada provincia. En la Feria de Abril, las carpas se llaman casetas.',
    },
  },
  'es:b2:07': {
    boss: { name: 'Sábia Aixa, do pátio das flores', icon: '🪴', about: 'Rega duzentos vasos e nenhum preconceito. Acha que toda briga acaba com chá, sombra e uma boa pergunta.' },
    curiosity: {
      pt: 'A Mesquita-Catedral de Córdoba tem mais de 800 colunas. Em maio, os moradores abrem os pátios floridos à visita; a festa é Patrimônio Imaterial da Humanidade desde 2012.',
      es: 'La Mezquita-Catedral de Córdoba tiene más de 800 columnas. En mayo, los vecinos abren sus patios floridos a las visitas; la fiesta es Patrimonio Inmaterial de la Humanidad desde 2012.',
    },
  },
  'es:b2:08': {
    boss: { name: 'Restaurador Leandro, do museu', icon: '🖌️', about: 'Reconhece um quadro falso pelo cheiro. Discute arte com paixão, mas muda de opinião se o argumento for bom.' },
    curiosity: {
      pt: 'Pablo Picasso nasceu em Málaga em 1881. A cidade tem um museu com as obras dele e também uma sede do Centro Pompidou, de Paris.',
      es: 'Pablo Picasso nació en Málaga en 1881. La ciudad tiene un museo con sus obras y también una sede del Centro Pompidou de París.',
    },
  },
  'es:b2:09': {
    boss: { name: 'Zoraida, guardiã da Alhambra', icon: '🪞', about: 'Fecha os portões à noite e fala com as fontes. Conhece o nome de cada pátio e não deixa ninguém encostar no gesso.' },
    curiosity: {
      pt: 'A Alhambra foi palácio e fortaleza dos reis násridas. Granada, o último reino muçulmano da Península, se rendeu em 1492, o mesmo ano da viagem de Colombo.',
      es: 'La Alhambra fue palacio y fortaleza de los reyes nazaríes. Granada, el último reino musulmán de la Península, se rindió en 1492, el mismo año del viaje de Colón.',
    },
  },
  'es:b2:10': {
    boss: { name: 'Profesora Amparo, do laboratório', icon: '🧬', about: 'De segunda a sábado programa robôs; no domingo, faz paella e mede o arroz com balança de laboratório. Não aceita palpite sem prova.' },
    curiosity: {
      pt: 'A Cidade das Artes e das Ciências, de Santiago Calatrava, fica no antigo leito do rio Turia, desviado depois da enchente de 1957. A paella nasceu na região de Valência.',
      es: 'La Ciudad de las Artes y las Ciencias, de Santiago Calatrava, está en el antiguo cauce del río Turia, desviado tras la riada de 1957. La paella nació en la zona de Valencia.',
    },
  },
  'es:b2:11': {
    boss: { name: 'Nil, o DJ do pôr do sol', icon: '🎧', about: 'Toca até o sol nascer e dorme até o sol se pôr. Diz que a noite revela quem a pessoa é, principalmente às seis da manhã.' },
    curiosity: {
      pt: 'A cidade antiga de Ibiza, Dalt Vila, é Patrimônio da Humanidade desde 1999. Nos anos 60, a ilha atraiu muitos hippies, e os mercadinhos deles existem até hoje.',
      es: 'La ciudad antigua de Ibiza, Dalt Vila, es Patrimonio de la Humanidad desde 1999. En los años sesenta, la isla atrajo a muchos hippies, y sus mercadillos siguen existiendo.',
    },
  },
  'es:b2:12': {
    boss: { name: 'Señora Bonet, da imobiliária', icon: '🏘️', about: 'Vende casa com vista para o mar mesmo quando o mar está a dez quilômetros. Negocia o contrato vírgula por vírgula.' },
    curiosity: {
      pt: 'A Catedral de Palma, chamada La Seu, fica ao lado do mar e tem uma das maiores rosáceas góticas do mundo. Antoni Gaudí trabalhou na reforma dela no começo do século XX.',
      es: 'La Catedral de Palma, llamada La Seu, está junto al mar y tiene uno de los rosetones góticos más grandes del mundo. Antoni Gaudí trabajó en su reforma a principios del siglo XX.',
    },
  },
  'es:b2:13': {
    boss: { name: 'Arquiteta Montse, das obras sem fim', icon: '📐', about: 'Trabalha numa obra que começou antes de a avó dela nascer. Tem paciência com pedra e nenhuma com quem responde pela metade.' },
    curiosity: {
      pt: 'A construção da Sagrada Família começou em 1882. Antoni Gaudí trabalhou nela por mais de 40 anos e está enterrado na cripta da igreja.',
      es: 'La construcción de la Sagrada Familia empezó en 1882. Antoni Gaudí trabajó en ella más de cuarenta años y está enterrado en la cripta de la iglesia.',
    },
  },
  'es:b2:14': {
    boss: { name: 'Irmão Pau, do mosteiro', icon: '🧘', about: 'Passou um ano sem falar e agora escolhe cada palavra. Escuta até o fim, espera um pouco e só então discorda.' },
    curiosity: {
      pt: 'O mosteiro de Montserrat guarda a imagem de La Moreneta, a Virgem negra, padroeira da Catalunha. O coro de meninos, a Escolania, é um dos mais antigos da Europa.',
      es: 'El monasterio de Montserrat guarda la imagen de La Moreneta, la Virgen negra, patrona de Cataluña. Su coro de niños, la Escolanía, es uno de los más antiguos de Europa.',
    },
  },
  'es:b2:15': {
    boss: { name: 'Doutor Dalmau, do bigode', icon: '🥚', about: 'Atende os pacientes deitado no divã, enquanto eles ficam de pé. Interpreta sonhos, relógios moles e principalmente os seus erros.' },
    curiosity: {
      pt: 'Salvador Dalí viveu em Portlligat, ao lado de Cadaqués, numa casa feita de várias cabanas de pescadores. Hoje a casa é um museu e se visita com reserva.',
      es: 'Salvador Dalí vivió en Portlligat, al lado de Cadaqués, en una casa hecha con varias barracas de pescadores. Hoy la casa es un museo y se visita con reserva.',
    },
  },
  'es:b2:16': {
    boss: { name: 'Jordi, o instrutor de esqui', icon: '🎿', about: 'Desce a montanha de costas e faz compras com a mesma velocidade. Sabe o preço de tudo dos dois lados da fronteira.' },
    curiosity: {
      pt: 'Andorra é um dos menores países da Europa e tem dois chefes de Estado: o bispo de Urgell e o presidente da França. A língua oficial é o catalão, mas quase todos falam espanhol.',
      es: 'Andorra es uno de los países más pequeños de Europa y tiene dos jefes de Estado: el obispo de Urgell y el presidente de Francia. La lengua oficial es el catalán, pero casi todos hablan español.',
    },
  },
  'es:b2:17': {
    boss: { name: 'Guia Agustina, dos cercos', icon: '🧨', about: 'Conta a guerra como se tivesse estado lá e pede sempre a mesma coisa: que ninguém esqueça e que ninguém repita.' },
    curiosity: {
      pt: 'Zaragoza resistiu a dois cercos do exército de Napoleão, em 1808 e 1809. A Basílica do Pilar fica à beira do rio Ebro, onde sopra um vento frio e forte, o cierzo.',
      es: 'Zaragoza resistió dos sitios del ejército de Napoleón, en 1808 y 1809. La Basílica del Pilar está a orillas del Ebro, donde sopla un viento frío y fuerte, el cierzo.',
    },
  },
  'es:b2:18': {
    boss: { name: 'Dona Begoña, da adega', icon: '🍇', about: 'Quinta geração da adega. Prova o vinho, prova o cliente e só fecha negócio depois do terceiro gole.' },
    curiosity: {
      pt: 'La Rioja é a região de vinhos mais famosa da Espanha. No mosteiro de San Millán, um monge escreveu nas margens de um livro algumas das palavras mais antigas da nossa família de línguas em solo espanhol.',
      es: 'La Rioja es la región de vinos más famosa de España. En el monasterio de San Millán, un monje escribió en los márgenes de un libro algunas de las palabras más antiguas en una lengua romance de España.',
    },
  },
  'es:b2:19': {
    boss: { name: 'Doutora Edurne, do pronto-socorro', icon: '🚑', about: 'Em julho não dorme. Costura, enfaixa e dá bronca, sempre nessa ordem, em quem corre na frente de touro.' },
    curiosity: {
      pt: 'A festa de San Fermín vai de 6 a 14 de julho. O escritor Ernest Hemingway a tornou famosa no mundo com o romance O Sol Também se Levanta, de 1926.',
      es: 'Las fiestas de San Fermín van del 6 al 14 de julio. El escritor Ernest Hemingway las hizo famosas en el mundo con la novela Fiesta, de 1926.',
    },
  },
  'es:b2:20': {
    boss: { name: 'Diretora Ainhoa, do festival', icon: '🎬', about: 'Corta cena, corta conversa e corta queijo. Dá um papel no próximo filme a quem defender bem a própria opinião.' },
    curiosity: {
      pt: 'O Festival de Cinema de San Sebastián existe desde 1953. Em basco, a cidade se chama Donostia. Nos bares do bairro antigo, os petiscos são os pintxos.',
      es: 'El Festival de Cine de San Sebastián existe desde 1953. En euskera, la ciudad se llama Donostia. En los bares de la parte vieja, las tapas se llaman pintxos.',
    },
  },
  'es:b2:21': {
    boss: { name: 'Dom Iñaki, do estaleiro', icon: '🏭', about: 'Começou soldando navios e terminou dirigindo a empresa. Respeita quem negocia olhando nos olhos e detesta palavra bonita sem número.' },
    curiosity: {
      pt: 'O Museu Guggenheim de Bilbao, de Frank Gehry, abriu em 1997 e é coberto de titânio. A aranha gigante ao lado dele, Maman, é da artista Louise Bourgeois.',
      es: 'El Museo Guggenheim de Bilbao, de Frank Gehry, abrió en 1997 y está cubierto de titanio. La araña gigante que hay al lado, Maman, es de la artista Louise Bourgeois.',
    },
  },
  'es:b2:22': {
    boss: { name: 'Arqueóloga Nela, da caverna', icon: '🏺', about: 'Escova um osso por três semanas sem reclamar. Desconfia de toda teoria, começando pelas próprias.' },
    curiosity: {
      pt: 'As pinturas de Altamira foram descobertas em 1879, graças a uma menina de oito anos, María, que viu os "bois" no teto. Durante anos, os especialistas não acreditaram que fossem pré-históricas.',
      es: 'Las pinturas de Altamira se descubrieron en 1879 gracias a una niña de ocho años, María, que vio los "bueyes" en el techo. Durante años, los expertos no creyeron que fueran prehistóricas.',
    },
  },
  'es:b2:23': {
    boss: { name: 'Pastor Pelayo, do queijo azul', icon: '🐐', about: 'Fala mais com as cabras do que com gente. Defende o lobo de manhã, as ovelhas à tarde e o queijo a qualquer hora.' },
    curiosity: {
      pt: 'Os Picos de Europa foram, em 1918, o primeiro parque nacional da Espanha. O queijo de Cabrales amadurece em cavernas naturais da montanha.',
      es: 'Los Picos de Europa fueron, en 1918, el primer parque nacional de España. El queso de Cabrales madura en cuevas naturales de la montaña.',
    },
  },
  'es:b2:24': {
    boss: { name: 'Uxía, a peregrina veterana', icon: '🎒', about: 'Já fez o Caminho onze vezes e ainda se perde na mesma esquina. Divide o pão, o esparadrapo e os conselhos.' },
    curiosity: {
      pt: 'Todos os anos, centenas de milhares de peregrinos chegam a Santiago de Compostela. Para receber o certificado, a compostela, é preciso andar pelo menos os últimos 100 quilômetros.',
      es: 'Cada año, cientos de miles de peregrinos llegan a Santiago de Compostela. Para recibir el certificado, la compostela, hay que caminar al menos los últimos cien kilómetros.',
    },
  },
  'es:b2:25': {
    boss: { name: 'Juíza Urraca, do tribunal', icon: '⚖️', about: 'Ouve os dois lados e depois mais um. Dá a sentença em voz baixa, e ninguém nunca pediu para ela repetir.' },
    curiosity: {
      pt: 'As Cortes de León, de 1188, são consideradas o testemunho mais antigo do sistema parlamentar europeu. A catedral da cidade tem cerca de 1.800 metros quadrados de vitrais.',
      es: 'Las Cortes de León, de 1188, se consideran el testimonio más antiguo del sistema parlamentario europeo. La catedral de la ciudad tiene unos 1.800 metros cuadrados de vidrieras.',
    },
  },
  'es:b2:26': {
    boss: { name: 'Catedrático Don Fermín, da universidade', icon: '🎓', about: 'Reprova com elegância e aprova com um suspiro. Exige argumento, fonte e exemplo, até para pedir um café.' },
    curiosity: {
      pt: 'A Universidade de Salamanca foi fundada em 1218. Na fachada há uma rã em cima de uma caveira: diz a tradição que quem a encontra sem ajuda passa nas provas.',
      es: 'La Universidad de Salamanca se fundó en 1218. En su fachada hay una rana sobre una calavera: dice la tradición que quien la encuentra sin ayuda aprueba los exámenes.',
    },
  },
  'es:b2:27': {
    boss: { name: 'Irmã Remedios, do convento', icon: '📜', about: 'Responde cartas de desconhecidos há trinta anos. Lê o que você sente antes de você achar a palavra.' },
    curiosity: {
      pt: 'A muralha de Ávila tem cerca de 2,5 quilômetros e 87 torres. Na cidade nasceu, em 1515, Santa Teresa de Jesus, uma das grandes escritoras da língua espanhola.',
      es: 'La muralla de Ávila mide unos 2,5 kilómetros y tiene 87 torres. En la ciudad nació, en 1515, Santa Teresa de Jesús, una de las grandes escritoras en lengua española.',
    },
  },
  'es:b2:28': {
    boss: { name: 'Engenheiro Marcelo, do aqueduto', icon: '🧱', about: 'Mede tudo duas vezes, até o açúcar. Admira os romanos e reclama de qualquer obra que dure menos de mil anos.' },
    curiosity: {
      pt: 'O aqueduto de Segóvia foi construído pelos romanos com blocos de granito sem argamassa. Diz a lenda que o diabo o fez numa noite. Tem 28 metros no ponto mais alto.',
      es: 'El acueducto de Segovia lo construyeron los romanos con bloques de granito sin mortero. Dice la leyenda que lo hizo el diablo en una noche. Mide 28 metros en su punto más alto.',
    },
  },
  'es:b2:29': {
    boss: { name: 'Paloma, a âncora do telejornal', icon: '📺', about: 'Faz a pergunta que ninguém quer responder e espera em silêncio. Confere tudo três vezes, inclusive o seu nome.' },
    curiosity: {
      pt: 'O Museu do Prado abriu em 1819 e guarda As Meninas, de Velázquez. Na Porta do Sol fica o Quilômetro Zero das estradas da Espanha, e ali os madrilenhos comem as doze uvas do Ano-Novo.',
      es: 'El Museo del Prado abrió en 1819 y guarda Las meninas, de Velázquez. En la Puerta del Sol está el Kilómetro Cero de las carreteras de España, y allí los madrileños comen las doce uvas de Nochevieja.',
    },
  },
  'es:b2:30': {
    boss: { name: 'Mestre Ramiro, da forja de espadas', icon: '⚒️', about: 'Bate o ferro e conta histórias no mesmo ritmo. É a última conversa antes de Dom Quixote, e ele quer saber se você está pronto para sonhar em espanhol.' },
    curiosity: {
      pt: 'Toledo é chamada de cidade das três culturas, porque cristãos, judeus e muçulmanos conviveram ali. O pintor El Greco viveu na cidade até morrer, em 1614.',
      es: 'A Toledo la llaman la ciudad de las tres culturas, porque allí convivieron cristianos, judíos y musulmanes. El pintor El Greco vivió en la ciudad hasta su muerte, en 1614.',
    },
  },
}
