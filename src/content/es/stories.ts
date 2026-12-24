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
}
