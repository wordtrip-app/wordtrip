import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Países 4 (shop deck, 🎁 Premium): the hard ones.
// The slug gives the flag (en/whoami/flags.ts). Each line: the clue | its Portuguese translation.

export const COUNTRIES_4 = cards('countries-4', [
  card('guatemala', 'Guatemala', 'Guatemala', [], `
    El Popol Vuh, el libro sagrado de los mayas quichés, viene de mis tierras. | O Popol Vuh, o livro sagrado dos maias quichés, vem das minhas terras.
    Mi moneda lleva el nombre de un pájaro verde de cola larga: el quetzal. | Minha moeda leva o nome de um pássaro verde de cauda longa: o quetzal.
    Unos muñequitos se llevan tus preocupaciones mientras duermes. | Uns bonequinhos levam embora as suas preocupações enquanto você dorme.
    Rigoberta Menchú ganó el Nobel de la Paz. | Rigoberta Menchú ganhou o Nobel da Paz.
    Miguel Ángel Asturias ganó el de Literatura. | Miguel Ángel Asturias ganhou o de Literatura.
    El lago Atitlán está entre tres volcanes. | O lago Atitlán fica entre três vulcões.
    En Antigua hay alfombras de flores en Semana Santa. | Em Antigua há tapetes de flores na Semana Santa.
    El cantante Ricardo Arjona es de aquí. | O cantor Ricardo Arjona é daqui.
    Tikal está en mi selva. | Tikal fica na minha selva.
    Estoy justo al sur de México. | Fico logo ao sul do México.`),
  card('haiti', 'Haití', 'Haiti', [], `
    Fui el primer país que terminó con la esclavitud. | Fui o primeiro país a acabar com a escravidão.
    Toussaint Louverture fue mi héroe. | Toussaint Louverture foi o meu herói.
    La palabra "zombi" salió de mis creencias. | A palavra "zumbi" saiu das minhas crenças.
    Mis autobuses pintados se llaman tap-tap. | Meus ônibus pintados se chamam tap-tap.
    Tuve que pagarle a Francia por mi libertad. | Tive de pagar à França pela minha liberdade.
    La selección de Brasil jugó aquí un partido por la paz en 2004. | A seleção do Brasil jogou aqui uma partida pela paz em 2004.
    El vudú es una religión de aquí. | O vodu é uma religião daqui.
    En 2010, un terremoto mató a cientos de miles de personas. | Em 2010, um terremoto matou centenas de milhares de pessoas.
    Hablo criollo y francés. | Falo crioulo e francês.
    Comparto mi isla con la República Dominicana. | Divido a minha ilha com a República Dominicana.`),
  card('nicaragua', 'Nicaragua', 'Nicarágua', [], `
    Casi me hicieron a mí el canal que tiene Panamá. | Quase fizeram em mim o canal que o Panamá tem.
    En mi lago vivían tiburones de agua dulce. | No meu lago viviam tubarões de água doce.
    La isla de Ometepe tiene dos volcanes. | A ilha de Ometepe tem dois vulcões.
    Puedes bajar en una tabla por el volcán Cerro Negro. | Você pode descer numa prancha pelo vulcão Cerro Negro.
    Un terremoto destruyó Managua en 1972. | Um terremoto destruiu Manágua em 1972.
    Un estadounidense, William Walker, se hizo mi presidente. | Um americano, William Walker, se fez meu presidente.
    Granada y León son mis ciudades coloniales. | Granada e León são as minhas cidades coloniais.
    Los sandinistas ganaron en 1979. | Os sandinistas venceram em 1979.
    El poeta Rubén Darío es mi orgullo. | O poeta Rubén Darío é o meu orgulho.
    Estoy entre Honduras y Costa Rica. | Fico entre Honduras e a Costa Rica.`),
  card('belize', 'Belice', 'Belize', ['Belize'], `
    Mi bandera es de las pocas que muestran personas. | Minha bandeira é uma das poucas que mostram pessoas.
    Mi antigua capital la destruyó un huracán, y construí otra. | Minha antiga capital foi destruída por um furacão, e construí outra.
    Unos menonitas de sombrero hacen mi queso. | Uns menonitas de chapéu fazem o meu queijo.
    Los garífunas tocan el tambor en mi costa. | Os garífunas tocam tambor no meu litoral.
    Mi capital, Belmopán, es muy pequeña. | Minha capital, Belmopan, é muito pequena.
    Guatemala dice que una parte de mí es suya. | A Guatemala diz que uma parte de mim é dela.
    La segunda barrera de coral más grande del mundo pasa por mí. | A segunda maior barreira de corais do mundo passa por mim.
    Un agujero azul perfecto atrae a los buzos. | Um buraco azul perfeito atrai os mergulhadores.
    Antes me llamaba Honduras Británica. | Antes me chamava Honduras Britânica.
    Soy el único país de América Central con el inglés como idioma oficial. | Sou o único país da América Central com o inglês como idioma oficial.`),
  card('guyana', 'Guyana', 'Guiana', [], `
    En 1978, más de 900 personas de una secta murieron en Jonestown. | Em 1978, mais de 900 pessoas de uma seita morreram em Jonestown.
    Manejo por la izquierda, como mis antiguos dueños. | Dirijo pela esquerda, como os meus antigos donos.
    El petróleo me hizo crecer más rápido que nadie desde 2020. | O petróleo me fez crescer mais rápido que ninguém desde 2020.
    La catarata Kaieteur cae más de 200 metros. | A catarata Kaieteur cai mais de 200 metros.
    El críquet es mi deporte, y no el fútbol. | O críquete é o meu esporte, e não o futebol.
    Muchos de los míos tienen abuelos de la India. | Muitos dos meus têm avós da Índia.
    Venezuela quiere el Esequibo, dos tercios de mí. | A Venezuela quer o Essequibo, dois terços de mim.
    Un puente me une con Bonfim, en Roraima. | Uma ponte me liga a Bonfim, em Roraima.
    Hablo inglés, el único en América del Sur. | Falo inglês, o único na América do Sul.
    Mi capital es Georgetown. | Minha capital é Georgetown.`),
  card('suriname', 'Surinam', 'Suriname', [], `
    Los ingleses me cambiaron por Nueva York con los holandeses. | Os ingleses me trocaram por Nova York com os holandeses.
    Muchos cracks del fútbol holandés tienen familia aquí. | Muitos craques do futebol holandês têm família aqui.
    Una mezquita y una sinagoga son vecinas en mi capital. | Uma mesquita e uma sinagoga são vizinhas na minha capital.
    La gente también habla sranan tongo. | As pessoas também falam sranan tongo.
    Mis cimarrones, esclavos que escaparon, viven en la selva. | Meus maroons, escravos que fugiram, vivem na selva.
    Hay comida de Java en mis mercados. | Há comida de Java nos meus mercados.
    Más del noventa por ciento de mí es selva. | Mais de noventa por cento de mim é selva.
    Soy el país más pequeño de América del Sur. | Sou o menor país da América do Sul.
    Mi idioma oficial es el neerlandés. | Meu idioma oficial é o holandês.
    Mi capital es Paramaribo. | Minha capital é Paramaribo.`),
  card('trinidad-and-tobago', 'Trinidad y Tobago', 'Trinidad e Tobago', ['Trinidad', 'Trinidad y Tabago'], `
    Tengo un lago de asfalto natural. | Tenho um lago de asfalto natural.
    V. S. Naipaul, Nobel de Literatura, nació aquí. | V. S. Naipaul, Nobel de Literatura, nasceu aqui.
    El ibis rojo está en mi escudo. | O guará-vermelho está no meu brasão.
    El limbo, pasar bajo un palo, es un baile mío. | O limbo, passar debaixo de uma vara, é uma dança minha.
    Nicki Minaj nació aquí. | Nicki Minaj nasceu aqui.
    Mi tambor de metal nació de barriles de petróleo. | Meu tambor de metal nasceu de barris de petróleo.
    El calipso y la soca suenan en mi carnaval. | O calipso e a soca tocam no meu carnaval.
    Estoy a pocos kilómetros de Venezuela. | Fico a poucos quilômetros da Venezuela.
    Mi capital es Puerto España. | Minha capital é Port of Spain.
    Soy dos islas en un solo nombre. | Sou duas ilhas num só nome.`),
  card('bahamas', 'Bahamas', 'Bahamas', ['Las Bahamas'], `
    Colón pisó aquí tierra americana por primera vez. | Colombo pisou aqui em terra americana pela primeira vez.
    Barbanegra tenía aquí una república de piratas. | Barba Negra tinha aqui uma república de piratas.
    En una playa mía nadan cerdos. | Numa praia minha nadam porcos.
    Sidney Poitier creció en una de mis islas. | Sidney Poitier cresceu numa das minhas ilhas.
    Hay arena de color rosa en Harbour Island. | Há areia cor-de-rosa em Harbour Island.
    El resort Atlantis tiene tiburones y toboganes. | O resort Atlantis tem tubarões e toboáguas.
    Muchos ricos tienen aquí sus empresas de papel. | Muitos ricos têm aqui as suas empresas de fachada.
    Los cruceros desde Miami paran en mí. | Os cruzeiros que saem de Miami param em mim.
    Soy unas 700 islas en el Atlántico. | Sou umas 700 ilhas no Atlântico.
    Mi capital es Nasáu. | Minha capital é Nassau.`),
  card('bhutan', 'Bután', 'Butão', [], `
    La televisión llegó aquí en 1999. | A televisão chegou aqui em 1999.
    Todos los turistas pagan una tarifa por día. | Todos os turistas pagam uma taxa por dia.
    Absorbo más carbono del que produzco. | Absorvo mais carbono do que produzo.
    Mi capital no tiene semáforos. | Minha capital não tem semáforos.
    El tiro con arco es mi deporte. | O tiro com arco é o meu esporte.
    Muy pocos pilotos pueden aterrizar en Paro. | Pouquíssimos pilotos podem pousar em Paro.
    Tengo un dragón blanco en la bandera. | Tenho um dragão branco na bandeira.
    El Nido del Tigre es un monasterio en un acantilado. | O Ninho do Tigre é um mosteiro num penhasco.
    Mido la felicidad de mi gente. | Meço a felicidade da minha gente.
    Soy un reino del Himalaya, y mi capital es Timbu. | Sou um reino do Himalaia, e minha capital é Thimphu.`),
  card('myanmar', 'Birmania', 'Mianmar', ['Myanmar'], `
    Las mujeres se pintan la cara con una pasta amarilla de árbol. | As mulheres pintam o rosto com uma pasta amarela de árvore.
    Miles de templos llenan la llanura de Bagan. | Milhares de templos enchem a planície de Bagan.
    Los pescadores del lago Inle reman con una pierna. | Os pescadores do lago Inle remam com uma perna.
    George Orwell fue policía aquí. | George Orwell foi policial aqui.
    Los mejores rubíes del mundo salen de mis minas. | Os melhores rubis do mundo saem das minhas minas.
    Los rohinyás huyeron de mí. | Os rohingyas fugiram de mim.
    Aung San Suu Kyi pasó años encerrada en su casa. | Aung San Suu Kyi passou anos presa em casa.
    Los militares cambiaron mi nombre en 1989. | Os militares mudaram o meu nome em 1989.
    Estoy entre la India y Tailandia. | Fico entre a Índia e a Tailândia.
    Rangún es mi ciudad más grande. | Rangum é a minha maior cidade.`),
  card('laos', 'Laos', 'Laos', [], `
    Soy el país más bombardeado de la historia por habitante. | Sou o país mais bombardeado da história por habitante.
    En una llanura mía hay miles de jarras gigantes de piedra. | Numa planície minha há milhares de jarros gigantes de pedra.
    Mi nombre antiguo era "reino del millón de elefantes". | Meu nome antigo era "reino de um milhão de elefantes".
    Como arroz pegajoso con las manos. | Como arroz grudento com as mãos.
    Una cerveza con cabeza de tigre es mi marca más conocida. | Uma cerveja com cabeça de tigre é a minha marca mais conhecida.
    En Luang Prabang, los monjes salen al amanecer por comida. | Em Luang Prabang, os monges saem ao amanhecer em busca de comida.
    Soy el único del Sudeste Asiático sin mar. | Sou o único do Sudeste Asiático sem mar.
    El Mekong es mi frontera con Tailandia. | O Mekong é a minha fronteira com a Tailândia.
    Estoy entre Vietnam y Tailandia. | Fico entre o Vietnã e a Tailândia.
    Mi capital es Vientián. | Minha capital é Vientiane.`),
  card('bangladesh', 'Bangladés', 'Bangladesh', ['Bangladesh'], `
    El 21 de febrero, día de la lengua materna, recuerda a mis estudiantes. | O 21 de fevereiro, dia da língua materna, lembra os meus estudantes.
    Muhammad Yunus prestaba poco dinero a los pobres y ganó el Nobel. | Muhammad Yunus emprestava pouco dinheiro aos pobres e ganhou o Nobel.
    George Harrison organizó un concierto por mí en 1971. | George Harrison organizou um show por mim em 1971.
    La playa de Cox's Bazar tiene más de cien kilómetros. | A praia de Cox's Bazar tem mais de cem quilômetros.
    Miles de bicicletas taxi llenan mis calles. | Milhares de riquixás enchem as minhas ruas.
    Mis fans adoran a la Argentina y a Brasil en los Mundiales. | Meus torcedores adoram a Argentina e o Brasil nas Copas.
    El agua cubre gran parte de mí cada año. | A água cobre grande parte de mim todo ano.
    Tu camiseta quizás se hizo en mis fábricas. | Talvez a sua camiseta tenha sido feita nas minhas fábricas.
    La India me rodea casi por completo. | A Índia me cerca quase por completo.
    Mi capital es Daca. | Minha capital é Daca.`),
  card('kazakhstan', 'Kazajistán', 'Cazaquistão', ['Kazajstán'], `
    La manzana nació en mis montañas. | A maçã nasceu nas minhas montanhas.
    Mi capital cambió de nombre varias veces, y una vez fue Nursultán. | Minha capital mudou de nome várias vezes, e uma vez foi Nursultan.
    La gente come carne de caballo en las fiestas. | As pessoas comem carne de cavalo nas festas.
    El mar de Aral casi desapareció en mi territorio. | O mar de Aral quase desapareceu no meu território.
    La Unión Soviética probaba bombas nucleares aquí. | A União Soviética testava bombas nucleares aqui.
    Las águilas doradas cazan con mis jinetes. | As águias-douradas caçam com os meus cavaleiros.
    Produzco más uranio que nadie. | Produzo mais urânio do que ninguém.
    Borat dice que es de aquí, pero es mentira. | Borat diz que é daqui, mas é mentira.
    Los cohetes rusos salen de Baikonur. | Os foguetes russos saem de Baikonur.
    Soy el país sin mar más grande del mundo. | Sou o maior país sem mar do mundo.`),
  card('uzbekistan', 'Uzbekistán', 'Uzbequistão', [], `
    Para llegar al océano desde mí hay que cruzar dos países. | Para chegar ao oceano a partir de mim é preciso cruzar dois países.
    Un astrónomo rey, Ulugh Beg, medía las estrellas. | Um rei astrônomo, Ulugh Beg, media as estrelas.
    La palabra "algoritmo" viene de un sabio de mi tierra. | A palavra "algoritmo" vem de um sábio da minha terra.
    El plov, arroz con cordero, se come los jueves. | O plov, arroz com cordeiro, é comido às quintas.
    Barcos oxidados descansan en un desierto que antes era mar. | Barcos enferrujados descansam num deserto que antes era mar.
    El algodón es mi "oro blanco". | O algodão é o meu "ouro branco".
    Tamerlán hizo aquí su capital. | Tamerlão fez aqui a sua capital.
    Bujará y Jiva eran paradas de camellos. | Bucara e Khiva eram paradas de camelos.
    Samarcanda brilla con azulejos azules. | Samarcanda brilha com azulejos azuis.
    Mi capital es Taskent. | Minha capital é Tashkent.`),
  card('georgia', 'Georgia', 'Geórgia', [], `
    Hago vino desde hace 8.000 años, en jarras bajo tierra. | Faço vinho há 8 mil anos, em jarros debaixo da terra.
    En la mesa, un maestro de brindis habla mucho rato. | À mesa, um mestre de brindes fala por muito tempo.
    Mi alfabeto redondo no se parece a ningún otro. | Meu alfabeto redondo não se parece com nenhum outro.
    Jasón buscó en mis tierras el vellocino de oro. | Jasão procurou nas minhas terras o velo de ouro.
    El khachapuri es un pan con queso y huevo. | O khachapuri é um pão com queijo e ovo.
    Stalin nació aquí, en Gori. | Stálin nasceu aqui, em Gori.
    Tengo el mismo nombre que un estado de Estados Unidos. | Tenho o mesmo nome de um estado dos Estados Unidos.
    Kvaratskhelia es mi futbolista estrella. | Kvaratskhelia é o meu jogador estrela.
    Rusia me atacó en 2008. | A Rússia me atacou em 2008.
    Mi capital es Tiflis. | Minha capital é Tbilisi.`),
  card('armenia', 'Armenia', 'Armênia', [], `
    Fui el primer reino cristiano, en el año 301. | Fui o primeiro reino cristão, no ano 301.
    El ajedrez es materia obligatoria en la escuela. | O xadrez é matéria obrigatória na escola.
    El monte Ararat es mi símbolo, pero está en otro país. | O monte Ararat é o meu símbolo, mas fica em outro país.
    Mis apellidos terminan en -ian. | Meus sobrenomes terminam em -ian.
    Charles Aznavour y Kim Kardashian tienen raíces aquí. | Charles Aznavour e Kim Kardashian têm raízes aqui.
    El pan lavash se hace en la pared de un horno. | O pão lavash é feito na parede de um forno.
    A Churchill le gustaba mi coñac, dicen. | Churchill gostava do meu conhaque, dizem.
    Una ciudad de Colombia y yo compartimos el nombre. | Uma cidade da Colômbia e eu temos o mesmo nome.
    Más de un millón de los míos murió en 1915. | Mais de um milhão dos meus morreu em 1915.
    Mi capital es Ereván. | Minha capital é Yerevan.`),
  card('oman', 'Omán', 'Omã', [], `
    El árbol del incienso de los Reyes Magos crece aquí. | A árvore do incenso dos Reis Magos cresce aqui.
    Zanzíbar fue mía durante mucho tiempo. | Zanzibar foi minha por muito tempo.
    Mi sultán Qabús me gobernó casi cincuenta años. | Meu sultão Qaboos me governou por quase cinquenta anos.
    Una daga curva está en mi bandera. | Uma adaga curva está na minha bandeira.
    Un trozo de mí está separado, y mira a Irán. | Um pedaço de mim fica separado, de frente para o Irã.
    Mi capital tiene casas bajas y blancas, casi sin rascacielos. | Minha capital tem casas baixas e brancas, quase sem arranha-céus.
    Las tortugas verdes ponen huevos en Ras al-Jinz. | As tartarugas-verdes põem ovos em Ras al-Jinz.
    Soy vecino de Yemen y de los Emiratos. | Sou vizinho do Iêmen e dos Emirados.
    Soy un sultanato de la península arábiga. | Sou um sultanato da península Arábica.
    Mi capital es Mascate. | Minha capital é Mascate.`),
  card('syria', 'Siria', 'Síria', [], `
    Un hámster dorado de aquí es el abuelo de casi todas las mascotas. | Um hamster dourado daqui é o avô de quase todos os de estimação.
    El jabón de Alepo tiene miles de años. | O sabão de Alepo tem milhares de anos.
    La reina Zenobia desafió a Roma desde Palmira. | A rainha Zenóbia desafiou Roma a partir de Palmira.
    San Pablo cayó del caballo camino a mi capital. | São Paulo caiu do cavalo a caminho da minha capital.
    Un castillo de los cruzados, el Krak, es mío. | Um castelo dos cruzados, o Krak, é meu.
    En algunos pueblos todavía se habla la lengua de Jesús. | Em alguns povoados ainda se fala a língua de Jesus.
    Muchos comerciantes de São Paulo vienen de mí. | Muitos comerciantes de São Paulo vêm de mim.
    La familia Asad cayó en 2024. | A família Assad caiu em 2024.
    Millones de refugiados salieron de mi guerra. | Milhões de refugiados saíram da minha guerra.
    Mi capital es Damasco. | Minha capital é Damasco.`),
  card('cyprus', 'Chipre', 'Chipre', [], `
    Afrodita nació de la espuma en una playa mía. | Afrodite nasceu da espuma numa praia minha.
    El cobre debe su nombre a mí. | O cobre deve o seu nome a mim.
    Otelo, el de Shakespeare, muere aquí. | Otelo, o de Shakespeare, morre aqui.
    Mi queso halloumi no se derrite en la plancha. | Meu queijo halloumi não derrete na chapa.
    Ricardo Corazón de León se casó aquí. | Ricardo Coração de Leão se casou aqui.
    Mi bandera muestra mi propio mapa. | Minha bandeira mostra o meu próprio mapa.
    Todavía hay bases militares británicas. | Ainda há bases militares britânicas.
    El norte es turco y el sur, griego. | O norte é turco e o sul, grego.
    Una línea verde divide mi capital, Nicosia. | Uma linha verde divide a minha capital, Nicósia.
    Soy una isla del este del Mediterráneo. | Sou uma ilha do leste do Mediterrâneo.`),
  card('malta', 'Malta', 'Malta', [], `
    Tengo templos más viejos que las pirámides. | Tenho templos mais velhos que as pirâmides.
    La película de Popeye dejó aquí un pueblo de madera. | O filme do Popeye deixou aqui uma vila de madeira.
    Una cruz de ocho puntas lleva mi nombre. | Uma cruz de oito pontas leva o meu nome.
    Mi idioma es árabe por dentro y se escribe con letras latinas. | Meu idioma é árabe por dentro e se escreve com letras latinas.
    San Pablo naufragó en mis costas. | São Paulo naufragou no meu litoral.
    Caravaggio pintó aquí y tuvo que huir. | Caravaggio pintou aqui e teve de fugir.
    Unos caballeros me defendieron de los turcos en 1565. | Uns cavaleiros me defenderam dos turcos em 1565.
    El halcón de una película negra es de aquí. | O falcão de um filme noir é daqui.
    Muchos jóvenes vienen a estudiar inglés y a la fiesta. | Muitos jovens vêm estudar inglês e fazer festa.
    Soy una isla al sur de Sicilia; mi capital es La Valeta. | Sou uma ilha ao sul da Sicília; minha capital é Valeta.`),
  card('estonia', 'Estonia', 'Estônia', [], `
    La gente vota por internet desde 2005. | As pessoas votam pela internet desde 2005.
    Skype nació aquí. | O Skype nasceu aqui.
    Mi pueblo cantó para ser libre. | Meu povo cantou para ser livre.
    Puedes ser "residente digital" sin venir nunca. | Você pode ser "residente digital" sem nunca vir.
    Tengo más de dos mil islas. | Tenho mais de duas mil ilhas.
    La mitad de mí es bosque. | Metade de mim é floresta.
    Mi idioma es primo del finlandés. | Meu idioma é primo do finlandês.
    El ferry desde Helsinki tarda dos horas. | A balsa que vem de Helsinque leva duas horas.
    Soy el más pequeño y el más al norte de los países bálticos. | Sou o menor e o mais ao norte dos países bálticos.
    Mi capital es Tallin. | Minha capital é Tallinn.`),
  card('slovenia', 'Eslovenia', 'Eslovênia', [], `
    Melania Trump nació aquí. | Melania Trump nasceu aqui.
    En casi cada pueblo hay colmenas pintadas. | Em quase todo povoado há colmeias pintadas.
    Un anfibio ciego y rosado vive en mis cuevas. | Um anfíbio cego e rosado vive nas minhas cavernas.
    Tengo solo 47 kilómetros de costa. | Tenho só 47 quilômetros de litoral.
    Los caballos blancos de Viena nacen en Lipica. | Os cavalos brancos de Viena nascem em Lipica.
    Luka Dončić lanza triples para mí. | Luka Dončić faz cestas de três por mim.
    Tadej Pogačar gana el Tour de Francia. | Tadej Pogačar ganha o Tour de France.
    El lago Bled tiene una iglesia en una islita. | O lago Bled tem uma igreja numa ilhota.
    Muchos me confunden con otro país, el que tiene su capital en Bratislava. | Muitos me confundem com outro país, o que tem capital em Bratislava.
    Mi capital es Liubliana. | Minha capital é Liubliana.`),
  card('albania', 'Albania', 'Albânia', [], `
    La Madre Teresa de Calcuta era de mi pueblo. | A Madre Teresa de Calcutá era do meu povo.
    Hay búnkeres de cemento por todas partes. | Há bunkers de cimento por toda parte.
    Mi gente llama a su país "tierra de las águilas". | Minha gente chama o seu país de "terra das águias".
    Fui el primer país oficialmente ateo. | Fui o primeiro país oficialmente ateu.
    Dua Lipa tiene familia de mi idioma. | Dua Lipa tem família do meu idioma.
    Un águila negra de dos cabezas está en mi bandera roja. | Uma águia negra de duas cabeças está na minha bandeira vermelha.
    Skanderbeg es mi héroe nacional. | Skanderbeg é o meu herói nacional.
    Enver Hoxha me cerró al mundo. | Enver Hoxha me fechou para o mundo.
    Estoy al norte de Grecia, frente a Italia. | Fico ao norte da Grécia, em frente à Itália.
    Mi capital es Tirana. | Minha capital é Tirana.`),
  card('liechtenstein', 'Liechtenstein', 'Liechtenstein', [], `
    Descubrí en los Juegos de 1936 que mi bandera era igual a la de Haití. | Descobri nos Jogos de 1936 que a minha bandeira era igual à do Haiti.
    El ejército suizo me invadió por error una noche. | O exército suíço me invadiu por engano uma noite.
    Mi último ejército volvió con un hombre más. | Meu último exército voltou com um homem a mais.
    Soy uno de los mayores fabricantes de dientes falsos. | Sou um dos maiores fabricantes de dentes postiços.
    Mis presos cumplen la pena en Austria. | Meus presos cumprem a pena na Áustria.
    El príncipe invita a todos a una cerveza en agosto. | O príncipe convida todos para uma cerveja em agosto.
    Uso el franco suizo. | Uso o franco suíço.
    No tengo aeropuerto. | Não tenho aeroporto.
    Estoy entre Suiza y Austria. | Fico entre a Suíça e a Áustria.
    Mi capital es Vaduz. | Minha capital é Vaduz.`),
  card('rwanda', 'Ruanda', 'Ruanda', [], `
    Las bolsas de plástico están prohibidas. | As sacolas de plástico são proibidas.
    El último sábado del mes, todos limpian la calle. | No último sábado do mês, todos limpam a rua.
    En mi Parlamento hay más mujeres que hombres. | No meu Parlamento há mais mulheres do que homens.
    Unos drones llevan sangre a los hospitales. | Uns drones levam sangue aos hospitais.
    Cambié el francés por el inglés en las escuelas. | Troquei o francês pelo inglês nas escolas.
    El Arsenal invitaba en su camiseta a visitarme. | O Arsenal convidava na sua camisa a me visitar.
    Me llaman la tierra de las mil colinas. | Me chamam de terra das mil colinas.
    Dian Fossey vivió aquí con los gorilas. | Dian Fossey viveu aqui com os gorilas.
    En 1994, los hutus mataron a cientos de miles de tutsis. | Em 1994, os hutus mataram centenas de milhares de tútsis.
    Mi capital es Kigali. | Minha capital é Kigali.`),
  card('botswana', 'Botsuana', 'Botsuana', ['Botswana'], `
    Mi moneda se llama "lluvia", porque aquí el agua vale mucho. | Minha moeda se chama "chuva", porque aqui a água vale muito.
    El río Okavango nunca llega al mar: muere en mi arena. | O rio Okavango nunca chega ao mar: morre na minha areia.
    El segundo diamante más grande del mundo apareció aquí en 2024. | O segundo maior diamante do mundo apareceu aqui em 2024.
    Tengo más elefantes que ningún otro país. | Tenho mais elefantes do que qualquer outro país.
    El rey Juan Carlos de España se rompió la cadera cazando aquí. | O rei Juan Carlos da Espanha quebrou o quadril caçando aqui.
    Mi primer presidente se casó con una inglesa, y fue un escándalo. | Meu primeiro presidente se casou com uma inglesa, e foi um escândalo.
    Los bosquimanos viven en el Kalahari. | Os bosquímanos vivem no Kalahari.
    Pasé de muy pobre a bastante rico sin guerras. | Passei de muito pobre a bastante rico sem guerras.
    Estoy justo al norte de Sudáfrica. | Fico logo ao norte da África do Sul.
    Mi capital es Gaborone. | Minha capital é Gaborone.`),
  card('namibia', 'Namibia', 'Namíbia', [], `
    La arena llena las casas de un pueblo fantasma, Kolmanskop. | A areia enche as casas de uma cidade fantasma, Kolmanskop.
    Las mujeres himba se cubren de tierra roja. | As mulheres himba se cobrem de terra vermelha.
    Mi costa está llena de esqueletos de barcos. | Meu litoral é cheio de esqueletos de navios.
    El guepardo corre libre en mis granjas. | O guepardo corre livre nas minhas fazendas.
    Fui colonia de Alemania. | Fui colônia da Alemanha.
    Mad Max: Furia en la carretera se filmó aquí. | Mad Max: Estrada da Fúria foi filmado aqui.
    Hay árboles muertos negros en Deadvlei. | Há árvores mortas negras em Deadvlei.
    Mis dunas rojas están entre las más altas del mundo. | Minhas dunas vermelhas estão entre as mais altas do mundo.
    Estoy al sur de Angola. | Fico ao sul de Angola.
    Mi capital es Windhoek. | Minha capital é Windhoek.`),
  card('zimbabwe', 'Zimbabue', 'Zimbábue', ['Zimbabwe'], `
    Tengo dieciséis idiomas oficiales. | Tenho dezesseis idiomas oficiais.
    Una ciudad de piedra medieval me dio el nombre. | Uma cidade de pedra medieval me deu o nome.
    El león Cecil murió aquí en 2015. | O leão Cecil morreu aqui em 2015.
    Doris Lessing creció en mis campos. | Doris Lessing cresceu nos meus campos.
    Unas rocas en equilibrio están en mis billetes. | Umas rochas em equilíbrio estão nas minhas notas.
    Imprimí un billete de cien billones. | Imprimi uma nota de cem trilhões.
    Robert Mugabe me gobernó 37 años. | Robert Mugabe me governou por 37 anos.
    Antes me llamaba Rodesia. | Antes me chamava Rodésia.
    Comparto las cataratas Victoria con Zambia. | Divido as cataratas Vitória com a Zâmbia.
    Mi capital es Harare. | Minha capital é Harare.`),
  card('mauritius', 'Mauricio', 'Maurício (ilhas Maurício)', ['Isla Mauricio', 'Islas Mauricio'], `
    Mark Twain escribió que Dios me hizo antes que al paraíso. | Mark Twain escreveu que Deus me fez antes do paraíso.
    Un sello de correos mío de 1847 vale millones. | Um selo de correio meu de 1847 vale milhões.
    Una ilusión parece una cascada debajo del mar. | Uma ilusão parece uma cachoeira debaixo do mar.
    Hay una tierra de siete colores en Chamarel. | Há uma terra de sete cores em Chamarel.
    El sega se baila descalzo en la arena. | O sega é dançado descalço na areia.
    Los hindúes son el grupo religioso más grande. | Os hindus são o maior grupo religioso.
    La caña de azúcar cubría casi todo. | A cana-de-açúcar cobria quase tudo.
    El dodo, un pájaro que ya no existe, solo vivía aquí. | O dodô, um pássaro que já não existe, só vivia aqui.
    Soy una isla del Índico, al este de Madagascar. | Sou uma ilha do Índico, a leste de Madagascar.
    Mi capital es Port Louis, y mi nombre es de hombre. | Minha capital é Port Louis, e meu nome é de homem.`),
  card('fiji', 'Fiyi', 'Fiji', ['Fiji', 'Fidji'], `
    Un agua embotellada muy cara lleva mi nombre. | Uma água engarrafada muito cara leva o meu nome.
    La gente toma kava, que duerme la lengua. | As pessoas tomam kava, que adormece a língua.
    Llevar sombrero en un pueblo es una falta de respeto. | Usar chapéu numa aldeia é falta de respeito.
    Gané el primer oro olímpico del rugby de siete. | Ganhei o primeiro ouro olímpico do rúgbi de sete.
    Tom Hanks habló aquí con una pelota, Wilson. | Tom Hanks falou aqui com uma bola, Wilson.
    En una isla mía, el día cambiaba en medio del camino. | Numa ilha minha, o dia mudava no meio do caminho.
    El saludo "bula" se oye en todas partes. | O cumprimento "bula" é ouvido em toda parte.
    Mi bandera todavía tiene la británica en una esquina. | Minha bandeira ainda tem a britânica num canto.
    Soy más de 300 islas en el Pacífico sur. | Sou mais de 300 ilhas no Pacífico Sul.
    Mi capital es Suva. | Minha capital é Suva.`),
])
