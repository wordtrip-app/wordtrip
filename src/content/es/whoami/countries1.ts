import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Países 1 (shop deck, 🧃 Básicos): the best-known countries, in very simple Spanish.
// The slug gives the flag (en/whoami/flags.ts). Each line: the clue | its Portuguese translation.

export const COUNTRIES_1 = cards('countries-1', [
  card('brazil', 'Brasil', 'Brasil', [], `
    Tuve un emperador en el siglo XIX. | Tive um imperador no século XIX.
    Tengo frontera con casi todos los países de mi continente. | Tenho fronteira com quase todos os países do meu continente.
    Más de 200 millones de personas viven en mí. | Mais de 200 milhões de pessoas moram em mim.
    La ciudad de Salvador está en mi costa. | A cidade de Salvador fica no meu litoral.
    Mi plato famoso, la feijoada, lleva frijoles negros. | Meu prato famoso, a feijoada, leva feijão-preto.
    Pelé nació aquí. | Pelé nasceu aqui.
    Soy el país más grande de América del Sur. | Sou o maior país da América do Sul.
    La samba es mi música. | O samba é a minha música.
    Mis vecinos hablan español, pero yo no. | Meus vizinhos falam espanhol, mas eu não.
    El Cristo Redentor está en Río de Janeiro. | O Cristo Redentor fica no Rio de Janeiro.`),
  card('argentina', 'Argentina', 'Argentina', [], `
    El Aconcagua, la montaña más alta de América, está aquí. | O Aconcágua, a montanha mais alta da América, fica aqui.
    Mi nombre viene de la plata. | Meu nome vem da prata.
    La gente dice "che" y "vos". | As pessoas dizem "che" e "vos".
    Mafalda, la niña de los cómics, nació aquí. | Mafalda, a menina dos quadrinhos, nasceu aqui.
    El asado del domingo es sagrado. | O churrasco de domingo é sagrado.
    Eva Perón es muy querida por mucha gente aquí. | Eva Perón é muito querida por muita gente aqui.
    El vino de Mendoza es famoso. | O vinho de Mendoza é famoso.
    El tango nació aquí y en Uruguay. | O tango nasceu aqui e no Uruguai.
    Maradona y Messi son mis héroes. | Maradona e Messi são meus heróis.
    Mi capital es Buenos Aires. | Minha capital é Buenos Aires.`),
  card('united-states', 'Estados Unidos', 'Estados Unidos', ['Estados Unidos de América', 'EE. UU.', 'EEUU', 'USA'], `
    Una parte de mi territorio era de México. | Uma parte do meu território era do México.
    Más de 40 millones de personas hablan español en casa aquí. | Mais de 40 milhões de pessoas falam espanhol em casa aqui.
    Mido la distancia en millas. | Meço a distância em milhas.
    Celebro mi independencia el 4 de julio. | Comemoro minha independência em 4 de julho.
    El jazz nació aquí, en Nueva Orleans. | O jazz nasceu aqui, em Nova Orleans.
    La NASA es mi agencia espacial. | A NASA é a minha agência espacial.
    Tengo 50 estados. | Tenho 50 estados.
    Miami y Los Ángeles están en mí. | Miami e Los Angeles ficam em mim.
    Mi moneda es el dólar. | Minha moeda é o dólar.
    Mi capital es Washington. | Minha capital é Washington.`),
  card('canada', 'Canadá', 'Canadá', [], `
    Tengo más lagos que ningún otro país. | Tenho mais lagos do que qualquer outro país.
    Toronto es mi ciudad más grande, pero no es mi capital. | Toronto é a minha maior cidade, mas não é a minha capital.
    Los osos polares visitan uno de mis pueblos, Churchill. | Os ursos-polares visitam uma das minhas cidadezinhas, Churchill.
    Céline Dion nació aquí. | Céline Dion nasceu aqui.
    El rey de Inglaterra también es mi rey. | O rei da Inglaterra também é o meu rei.
    En Montreal se habla francés. | Em Montreal se fala francês.
    Solo Rusia es más grande que yo. | Só a Rússia é maior do que eu.
    El hockey sobre hielo es mi pasión. | O hóquei no gelo é a minha paixão.
    Tengo una hoja roja en mi bandera. | Tenho uma folha vermelha na minha bandeira.
    Estoy al norte de Estados Unidos. | Fico ao norte dos Estados Unidos.`),
  card('mexico', 'México', 'México', ['Méjico'], `
    Tengo 32 estados, contando la capital. | Tenho 32 estados, contando a capital.
    El chocolate y el maíz vienen de mis tierras. | O chocolate e o milho vêm das minhas terras.
    Frida Kahlo pintaba aquí. | Frida Kahlo pintava aqui.
    El tequila lleva el nombre de uno de mis pueblos. | A tequila leva o nome de uma das minhas cidadezinhas.
    Organicé tres Mundiales de fútbol. | Sediei três Copas do Mundo de futebol.
    Mi comida es muy picante. | Minha comida é muito apimentada.
    La Virgen de Guadalupe es muy importante aquí. | A Virgem de Guadalupe é muito importante aqui.
    Los aztecas y los mayas vivían aquí. | Os astecas e os maias viviam aqui.
    Celebro el Día de Muertos con flores y calaveras. | Comemoro o Dia dos Mortos com flores e caveiras.
    Los tacos y los mariachis son míos. | Os tacos e os mariachis são meus.`),
  card('japan', 'Japón', 'Japão', [], `
    Mi emperador casi no tiene poder político. | Meu imperador quase não tem poder político.
    Muchas familias de São Paulo vinieron de mí. | Muitas famílias de São Paulo vieram de mim.
    La gente se quita los zapatos al entrar en casa. | As pessoas tiram os sapatos ao entrar em casa.
    En primavera, todos salen a ver los cerezos. | Na primavera, todos saem para ver as cerejeiras.
    Los trenes casi nunca llegan tarde. | Os trens quase nunca atrasam.
    El anime y el manga vienen de aquí. | O anime e o mangá vêm daqui.
    Los samuráis eran mis guerreros. | Os samurais eram os meus guerreiros.
    Hiroshima es una de mis ciudades. | Hiroshima é uma das minhas cidades.
    El sushi es mi plato más famoso. | O sushi é o meu prato mais famoso.
    Mi capital es Tokio. | Minha capital é Tóquio.`),
  card('china', 'China', 'China', [], `
    Inventé el papel y la pólvora. | Inventei o papel e a pólvora.
    Mi Año Nuevo cae en enero o febrero, con dragones y luces. | Meu Ano-Novo cai em janeiro ou fevereiro, com dragões e luzes.
    Un ejército de soldados de barro duerme bajo mi tierra. | Um exército de soldados de barro dorme debaixo da minha terra.
    Confucio era un maestro de aquí. | Confúcio era um mestre daqui.
    En mi idioma, el tono cambia el significado. | No meu idioma, o tom muda o significado.
    El té nació aquí. | O chá nasceu aqui.
    El rojo trae buena suerte aquí. | O vermelho traz boa sorte aqui.
    Los pandas son mi símbolo. | Os pandas são o meu símbolo.
    Mi capital es Pekín. | Minha capital é Pequim.
    Tengo un muro de miles de kilómetros. | Tenho uma muralha de milhares de quilômetros.`),
  card('india', 'India', 'Índia', ['La India'], `
    El número cero se desarrolló aquí. | O número zero se desenvolveu aqui.
    El yoga nació aquí hace miles de años. | A ioga nasceu aqui há milhares de anos.
    El críquet es mi deporte favorito. | O críquete é o meu esporte favorito.
    Colón quería llegar a mí, pero encontró América. | Colombo queria chegar a mim, mas encontrou a América.
    Las bodas duran varios días y tienen mucho color. | Os casamentos duram vários dias e têm muita cor.
    Las mujeres llevan un vestido llamado sari. | As mulheres usam um vestido chamado sári.
    La vaca es un animal sagrado aquí. | A vaca é um animal sagrado aqui.
    Gandhi luchó sin violencia por mi libertad. | Gandhi lutou sem violência pela minha liberdade.
    Soy el país con más habitantes del mundo. | Sou o país com mais habitantes do mundo.
    El Taj Mahal está en Agra, una de mis ciudades. | O Taj Mahal fica em Agra, uma das minhas cidades.`),
  card('france', 'Francia', 'França', [], `
    Tengo una frontera con Brasil, en América del Sur. | Tenho uma fronteira com o Brasil, na América do Sul.
    Cannes, una de mis ciudades, tiene un festival de cine. | Cannes, uma das minhas cidades, tem um festival de cinema.
    Corté la cabeza de mi rey en 1793. | Cortei a cabeça do meu rei em 1793.
    Asterix vive en una de mis aldeas. | Asterix mora numa das minhas aldeias.
    El champán solo puede venir de una de mis regiones. | O champanhe só pode vir de uma das minhas regiões.
    Mbappé juega para mí. | Mbappé joga por mim.
    Napoleón fue mi emperador. | Napoleão foi o meu imperador.
    Los Pirineos me separan de España. | Os Pireneus me separam da Espanha.
    Mi pan es largo y se llama baguette. | Meu pão é comprido e se chama baguete.
    Mi capital es París. | Minha capital é Paris.`),
  card('italy', 'Italia', 'Itália', [], `
    Tengo tres volcanes activos famosos. | Tenho três vulcões ativos famosos.
    Pinocho nació aquí. | Pinóquio nasceu aqui.
    Muchas familias de São Paulo y de Buenos Aires vienen de mí. | Muitas famílias de São Paulo e de Buenos Aires vêm de mim.
    La Ferrari es roja y es mía. | A Ferrari é vermelha e é minha.
    La ciudad de Milán es famosa por la moda. | A cidade de Milão é famosa pela moda.
    Julieta espera a Romeo en Verona. | Julieta espera Romeu em Verona.
    Sicilia es mi isla más grande. | A Sicília é a minha maior ilha.
    El espresso es un arte aquí. | O espresso é uma arte aqui.
    El Vaticano está dentro de mi capital. | O Vaticano fica dentro da minha capital.
    Tengo forma de bota. | Tenho formato de bota.`),
  card('spain', 'España', 'Espanha', [], `
    En un pueblo mío, la gente se lanza tomates en agosto. | Numa cidadezinha minha, as pessoas jogam tomates umas nas outras em agosto.
    En mí se hablan también catalán, gallego y vasco. | Em mim também se falam catalão, galego e basco.
    Mi himno no tiene letra. | Meu hino não tem letra.
    Las islas Canarias son mías. | As ilhas Canárias são minhas.
    Como doce uvas en Año Nuevo. | Como doze uvas no Ano-Novo.
    Picasso y Dalí nacieron aquí. | Picasso e Dalí nasceram aqui.
    En San Fermín, la gente corre delante de los toros. | Em San Fermín, as pessoas correm na frente dos touros.
    Rafa Nadal es de aquí. | Rafa Nadal é daqui.
    Esta app termina su viaje en mí. | Este app termina a viagem em mim.
    Mi capital es Madrid. | Minha capital é Madri.`),
  card('portugal', 'Portugal', 'Portugal', [], `
    Un terremoto destruyó mi capital en 1755. | Um terremoto destruiu a minha capital em 1755.
    Hago casi la mitad del corcho del mundo. | Faço quase metade da cortiça do mundo.
    En 1974 tuve una revolución con flores, los claveles. | Em 1974 tive uma revolução com flores, os cravos.
    Mis paredes tienen azulejos azules y blancos. | Minhas paredes têm azulejos azuis e brancos.
    Un vino dulce viene de la ciudad de Oporto. | Um vinho doce vem da cidade do Porto.
    El bacalao es mi plato nacional. | O bacalhau é o meu prato nacional.
    La Virgen de Fátima apareció aquí, según la tradición. | A Virgem de Fátima apareceu aqui, segundo a tradição.
    Vasco da Gama salió de aquí hacia la India. | Vasco da Gama saiu daqui para a Índia.
    Mi capital es Lisboa. | Minha capital é Lisboa.
    Pedro Álvares Cabral salió de mis puertos y llegó a Brasil. | Pedro Álvares Cabral saiu dos meus portos e chegou ao Brasil.`),
  card('germany', 'Alemania', 'Alemanha', [], `
    Hasta 1990 yo era dos países. | Até 1990 eu era dois países.
    Tengo más de mil tipos de salchicha. | Tenho mais de mil tipos de salsicha.
    En algunas de mis autopistas no hay límite de velocidad. | Em algumas das minhas rodovias não há limite de velocidade.
    Los hermanos Grimm escribieron sus cuentos aquí. | Os irmãos Grimm escreveram seus contos aqui.
    Einstein nació aquí, en la ciudad de Ulm. | Einstein nasceu aqui, na cidade de Ulm.
    Gutenberg imprimió aquí su Biblia. | Gutenberg imprimiu aqui a sua Bíblia.
    Mis palabras pueden ser larguísimas. | Minhas palavras podem ser compridíssimas.
    Mi fiesta de la cerveza está en Múnich. | A minha festa da cerveja fica em Munique.
    Le gané 7 a 1 a Brasil. | Ganhei de 7 a 1 do Brasil.
    Mi capital es Berlín. | Minha capital é Berlim.`),
  card('united-kingdom', 'Reino Unido', 'Reino Unido', ['Gran Bretaña', 'Inglaterra'], `
    En 2020 salí de la Unión Europea. | Em 2020 saí da União Europeia.
    Las Malvinas me separan de la Argentina. | As Malvinas me separam da Argentina.
    El monstruo del lago Ness vive aquí, dicen. | O monstro do lago Ness mora aqui, dizem.
    Tengo un peñón pegado a España: Gibraltar. | Tenho um rochedo grudado na Espanha: Gibraltar.
    Shakespeare escribió aquí sus obras. | Shakespeare escreveu aqui as suas peças.
    A las cinco tomo el té. | Às cinco tomo chá.
    Mis autobuses rojos tienen dos pisos. | Meus ônibus vermelhos têm dois andares.
    Escocia y Gales son parte de mí. | A Escócia e o País de Gales são parte de mim.
    Isabel II fue mi reina durante setenta años. | Elizabeth II foi a minha rainha durante setenta anos.
    Mi capital es Londres. | Minha capital é Londres.`),
  card('australia', 'Australia', 'Austrália', [], `
    Los primeros barcos ingleses me llenaron de presos. | Os primeiros navios ingleses me encheram de presos.
    Los aborígenes viven aquí desde hace unos 50.000 años. | Os aborígenes vivem aqui há uns 50 mil anos.
    Casi toda mi gente vive cerca del mar. | Quase toda a minha gente mora perto do mar.
    El ornitorrinco pone huevos y vive en mis ríos. | O ornitorrinco põe ovos e vive nos meus rios.
    Un torneo grande de tenis se juega en Melbourne, en enero. | Um grande torneio de tênis é jogado em Melbourne, em janeiro.
    Papá Noel llega a mis playas en pleno calor. | O Papai Noel chega às minhas praias em pleno calor.
    Mel Gibson creció aquí. | Mel Gibson cresceu aqui.
    El teatro de ópera de Sídney parece un barco de vela. | O teatro de ópera de Sydney parece um barco à vela.
    Los koalas duermen en mis árboles. | Os coalas dormem nas minhas árvores.
    El canguro es mi animal más famoso. | O canguru é o meu animal mais famoso.`),
  card('russia', 'Rusia', 'Rússia', [], `
    Cuando desayuno en el oeste, ceno en el este. | Quando tomo café da manhã no oeste, janto no leste.
    Tolstói y Dostoievski escribían en mi idioma. | Tolstói e Dostoiévski escreviam no meu idioma.
    Mi alfabeto se llama cirílico. | Meu alfabeto se chama cirílico.
    La primera mujer en el espacio era de aquí. | A primeira mulher no espaço era daqui.
    El ballet Bolshói es famoso en todo el mundo. | O balé Bolshoi é famoso no mundo todo.
    Una muñeca tiene otra dentro, y otra, y otra. | Uma boneca tem outra dentro, e outra, e outra.
    El vodka es mi bebida típica. | A vodca é a minha bebida típica.
    Antes me llamaba Unión Soviética, con otros catorce. | Antes me chamava União Soviética, com outros catorze.
    Soy el país más grande del mundo. | Sou o maior país do mundo.
    Mi capital es Moscú. | Minha capital é Moscou.`),
  card('egypt', 'Egipto', 'Egito', [], `
    Los gatos eran sagrados aquí. | Os gatos eram sagrados aqui.
    El faro de Alejandría era una maravilla del mundo antiguo. | O farol de Alexandria era uma maravilha do mundo antigo.
    La piedra de Rosetta ayudó a leer mi escritura. | A pedra de Roseta ajudou a ler a minha escrita.
    Un canal une el mar Rojo con el Mediterráneo. | Um canal une o mar Vermelho ao Mediterrâneo.
    Mohamed Salah juega para mí. | Mohamed Salah joga por mim.
    Moisés salió de aquí con su pueblo, según la Biblia. | Moisés saiu daqui com o seu povo, segundo a Bíblia.
    Cleopatra fue mi reina. | Cleópatra foi a minha rainha.
    El Nilo es mi vida. | O Nilo é a minha vida.
    Las momias dormían en mis tumbas. | As múmias dormiam nos meus túmulos.
    Las pirámides de Guiza están en mí. | As pirâmides de Gizé ficam em mim.`),
  card('south-africa', 'Sudáfrica', 'África do Sul', ['África del Sur'], `
    Un país pequeño, Lesoto, está completamente dentro de mí. | Um país pequeno, Lesoto, fica completamente dentro de mim.
    El primer trasplante de corazón se hizo aquí, en 1967. | O primeiro transplante de coração foi feito aqui, em 1967.
    Tengo muchos diamantes y mucho oro. | Tenho muitos diamantes e muito ouro.
    Shakira cantó "Waka Waka" para mi Mundial. | Shakira cantou "Waka Waka" para a minha Copa.
    Las vuvuzelas hacían mucho ruido en mis estadios. | As vuvuzelas faziam muito barulho nos meus estádios.
    Johannesburgo es mi ciudad más grande. | Joanesburgo é a minha maior cidade.
    Gandhi trabajó aquí como abogado. | Gandhi trabalhou aqui como advogado.
    El apartheid separaba a los blancos y a los negros. | O apartheid separava os brancos e os negros.
    Mandela pasó 27 años en mis cárceles. | Mandela passou 27 anos nas minhas prisões.
    Estoy en la punta de abajo de mi continente. | Fico na ponta de baixo do meu continente.`),
  card('chile', 'Chile', 'Chile', [], `
    El terremoto más fuerte de la historia ocurrió aquí en 1960. | O terremoto mais forte da história aconteceu aqui em 1960.
    Soy el mayor productor de cobre del mundo. | Sou o maior produtor de cobre do mundo.
    Mi gente dice "po" al final de las frases. | Minha gente diz "po" no fim das frases.
    33 mineros vivieron 69 días bajo mi tierra. | 33 mineiros viveram 69 dias debaixo da minha terra.
    Gabriela Mistral ganó el Nobel. | Gabriela Mistral ganhou o Nobel.
    Valparaíso tiene casas de colores en los cerros. | Valparaíso tem casas coloridas nos morros.
    Los moáis de la Isla de Pascua son míos. | Os moais da Ilha de Páscoa são meus.
    Los Andes me separan de la Argentina. | Os Andes me separam da Argentina.
    Mi capital es Santiago. | Minha capital é Santiago.
    Soy el país más largo y estrecho de América. | Sou o país mais comprido e estreito da América.`),
  card('peru', 'Perú', 'Peru', ['El Perú'], `
    Tengo miles de tipos de papa. | Tenho milhares de tipos de batata.
    Un refresco amarillo, Inca Kola, le gana a la Coca-Cola aquí. | Um refrigerante amarelo, a Inca Kola, ganha da Coca-Cola aqui.
    Mario Vargas Llosa nació en Arequipa. | Mario Vargas Llosa nasceu em Arequipa.
    El oso Paddington viene de mis selvas. | O urso Paddington vem das minhas selvas.
    El quechua también es mi idioma. | O quíchua também é o meu idioma.
    El pisco sour es mi cóctel. | O pisco sour é o meu coquetel.
    La lana de mis alpacas es muy suave. | A lã das minhas alpacas é muito macia.
    El ceviche es mi orgullo. | O ceviche é o meu orgulho.
    Los incas vivían en mis montañas. | Os incas viviam nas minhas montanhas.
    Mi capital es Lima. | Minha capital é Lima.`),
  card('colombia', 'Colombia', 'Colômbia', [], `
    Tengo más especies de aves que ningún otro país. | Tenho mais espécies de aves do que qualquer outro país.
    Las esmeraldas de aquí son las más famosas. | As esmeraldas daqui são as mais famosas.
    Un río mío, Caño Cristales, tiene cinco colores. | Um rio meu, o Caño Cristales, tem cinco cores.
    Fernando Botero pintaba personas gordas. | Fernando Botero pintava pessoas gordas.
    El vallenato se toca con acordeón. | O vallenato é tocado com acordeão.
    Cali es la capital de la salsa. | Cáli é a capital da salsa.
    El carnaval de Barranquilla es enorme. | O carnaval de Barranquilla é enorme.
    James Rodríguez juega para mí. | James Rodríguez joga por mim.
    Shakira y Karol G son de aquí. | Shakira e Karol G são daqui.
    Mi capital es Bogotá. | Minha capital é Bogotá.`),
  card('greece', 'Grecia', 'Grécia', [], `
    Las palabras "teatro" y "filosofía" vienen de mí. | As palavras "teatro" e "filosofia" vêm de mim.
    La gente rompía platos en las fiestas. | As pessoas quebravam pratos nas festas.
    Alejandro Magno salió de aquí a conquistar el mundo. | Alexandre, o Grande, saiu daqui para conquistar o mundo.
    La película Mamma Mia! se filmó en mis islas. | O filme Mamma Mia! foi filmado nas minhas ilhas.
    Un maratón es la distancia entre dos lugares míos. | Uma maratona é a distância entre dois lugares meus.
    El Minotauro vivía en Creta. | O Minotauro vivia em Creta.
    Sócrates y Platón pensaban en mis plazas. | Sócrates e Platão pensavam nas minhas praças.
    El yogur y la feta son muy ricos aquí. | O iogurte e o queijo feta são muito gostosos aqui.
    Zeus vivía en el monte Olimpo. | Zeus vivia no monte Olimpo.
    Mi capital es Atenas. | Minha capital é Atenas.`),
  card('netherlands', 'Países Bajos', 'Países Baixos, Holanda', ['Holanda', 'Los Países Bajos'], `
    España me gobernó hasta el siglo XVII. | A Espanha me governou até o século XVII.
    Gobernaba el nordeste de Brasil en tiempos de Nassau. | Eu governava o Nordeste do Brasil no tempo de Nassau.
    Mi gente usaba zapatos de madera. | Minha gente usava sapatos de madeira.
    Róterdam es el puerto más grande de Europa. | Roterdã é o maior porto da Europa.
    Rembrandt pintó aquí La ronda de noche. | Rembrandt pintou aqui A Ronda Noturna.
    Philips y Heineken son marcas mías. | Philips e Heineken são marcas minhas.
    Perdí tres finales del Mundial, una contra España. | Perdi três finais de Copa do Mundo, uma contra a Espanha.
    Le gané tierra al mar. | Ganhei terra do mar.
    Tengo molinos y tulipanes. | Tenho moinhos e tulipas.
    Mi capital es Ámsterdam. | Minha capital é Amsterdã.`),
  card('switzerland', 'Suiza', 'Suíça', [], `
    No entré en ninguna de las dos guerras mundiales. | Não entrei em nenhuma das duas guerras mundiais.
    Mi gente vota varias veces al año. | Minha gente vota várias vezes por ano.
    Heidi vive en mis montañas con su abuelo. | Heidi mora nas minhas montanhas com o avô.
    Las navajas rojas de bolsillo son de aquí. | Os canivetes vermelhos são daqui.
    La FIFA tiene su casa en Zúrich. | A FIFA tem sua sede em Zurique.
    La gente comparte una olla de queso derretido. | As pessoas dividem uma panela de queijo derretido.
    Ginebra es una de mis ciudades. | Genebra é uma das minhas cidades.
    Tengo muchos bancos y muchos relojes. | Tenho muitos bancos e muitos relógios.
    Los Alpes están en todas mis postales. | Os Alpes estão em todos os meus cartões-postais.
    Mi bandera es un cuadrado rojo con una cruz blanca. | Minha bandeira é um quadrado vermelho com uma cruz branca.`),
  card('ireland', 'Irlanda', 'Irlanda', [], `
    En el siglo XIX, el hambre mandó a un millón de los míos a América. | No século XIX, a fome mandou um milhão dos meus para a América.
    No hay serpientes en mis campos. | Não há cobras nos meus campos.
    James Joyce y Oscar Wilde son de aquí. | James Joyce e Oscar Wilde são daqui.
    Los acantilados de Moher miran al Atlántico. | Os penhascos de Moher olham para o Atlântico.
    Un duende pequeño guarda una olla de oro. | Um duende pequeno guarda um pote de ouro.
    En mis pubs siempre hay música. | Nos meus pubs sempre tem música.
    Tengo muchas ovejas y mucha lluvia. | Tenho muitas ovelhas e muita chuva.
    El trébol es mi símbolo. | O trevo é o meu símbolo.
    El 17 de marzo, todos se visten de verde. | Em 17 de março, todo mundo se veste de verde.
    Mi capital es Dublín. | Minha capital é Dublin.`),
  card('jamaica', 'Jamaica', 'Jamaica', [], `
    España me perdió ante los ingleses en 1655. | A Espanha me perdeu para os ingleses em 1655.
    James Bond nació en una casa mía, porque su autor escribía aquí. | James Bond nasceu numa casa minha, porque o autor escrevia aqui.
    Mi bandera no tiene rojo, ni blanco, ni azul. | Minha bandeira não tem vermelho, nem branco, nem azul.
    En México, una bebida de flor roja tiene mi nombre. | No México, uma bebida de flor vermelha tem o meu nome.
    Los rastafaris viven en mis montañas. | Os rastafáris vivem nas minhas montanhas.
    Mi café de montaña es muy caro. | Meu café de montanha é muito caro.
    Mi equipo de trineo fue a los Juegos de Invierno sin nieve en casa. | Minha equipe de trenó foi aos Jogos de Inverno sem neve em casa.
    Corro más rápido que nadie, con Usain Bolt. | Corro mais rápido que ninguém, com Usain Bolt.
    El reggae es mi música. | O reggae é a minha música.
    Bob Marley es mi hijo más famoso. | Bob Marley é o meu filho mais famoso.`),
  card('cuba', 'Cuba', 'Cuba', [], `
    Ernest Hemingway vivió aquí veinte años. | Ernest Hemingway viveu aqui vinte anos.
    El colibrí más pequeño del mundo vive en mí. | O menor beija-flor do mundo vive em mim.
    Mando médicos a muchos países. | Mando médicos para muitos países.
    El béisbol es mi deporte. | O beisebol é o meu esporte.
    José Martí es mi héroe y mi poeta. | José Martí é o meu herói e o meu poeta.
    El daiquirí es una bebida mía. | O daiquiri é uma bebida minha.
    Los músicos de Buena Vista Social Club son de aquí. | Os músicos do Buena Vista Social Club são daqui.
    Mis carros son muy viejos. | Meus carros são muito velhos.
    Fidel Castro me gobernó casi cincuenta años. | Fidel Castro me governou por quase cinquenta anos.
    Mi capital es La Habana. | Minha capital é Havana.`),
  card('south-korea', 'Corea del Sur', 'Coreia do Sul', ['República de Corea'], `
    Un rey inventó mi alfabeto en el siglo XV. | Um rei inventou o meu alfabeto no século XV.
    Los bebés aquí cumplían un año el día que nacían. | Os bebês aqui já tinham um ano no dia em que nasciam.
    El taekwondo es mi arte marcial. | O taekwondo é a minha arte marcial.
    Organicé un Mundial con Japón en 2002. | Sediei uma Copa com o Japão em 2002.
    Mis productos para la piel son muy populares. | Meus produtos para a pele são muito populares.
    La serie El juego del calamar es mía. | A série Round 6 é minha.
    Una frontera con soldados está muy cerca de mi capital. | Uma fronteira com soldados fica muito perto da minha capital.
    "Gangnam Style" salió de aquí. | "Gangnam Style" saiu daqui.
    El grupo BTS canta en mi idioma. | O grupo BTS canta no meu idioma.
    Mi capital es Seúl. | Minha capital é Seul.`),
  card('turkey', 'Turquía', 'Turquia', [], `
    La ciudad de Troya estaba en mi tierra. | A cidade de Troia ficava na minha terra.
    Los tulipanes salieron de aquí hacia Holanda. | As tulipas saíram daqui para a Holanda.
    San Nicolás, el verdadero Papá Noel, vivió aquí. | São Nicolau, o verdadeiro Papai Noel, viveu aqui.
    Mis telenovelas se ven en toda América Latina. | Minhas novelas são vistas em toda a América Latina.
    Un amuleto azul en forma de ojo protege las casas. | Um amuleto azul em forma de olho protege as casas.
    El baklava es un dulce mío con nueces. | A baklava é um doce meu com nozes.
    Santa Sofía fue iglesia, mezquita y museo. | Santa Sofia foi igreja, mesquita e museu.
    Fui el centro del Imperio otomano. | Fui o centro do Império Otomano.
    Una de mis ciudades está en dos continentes. | Uma das minhas cidades fica em dois continentes.
    Estambul es mi ciudad más grande. | Istambul é a minha maior cidade.`),
  card('thailand', 'Tailandia', 'Tailândia', [], `
    Ofender a mi rey puede llevarte a la cárcel. | Ofender o meu rei pode levar você à prisão.
    Tocar la cabeza de alguien es de mala educación aquí. | Tocar na cabeça de alguém é falta de educação aqui.
    Mi Año Nuevo es en abril, con guerras de agua. | Meu Ano-Novo é em abril, com guerras de água.
    Leonardo DiCaprio filmó La playa aquí. | Leonardo DiCaprio filmou A Praia aqui.
    La gente saluda con las manos juntas. | As pessoas se cumprimentam com as mãos juntas.
    Los monjes llevan ropa naranja. | Os monges usam roupa laranja.
    Compras fruta en un mercado que flota. | Você compra fruta num mercado flutuante.
    El tuk-tuk es un taxi de tres ruedas. | O tuk-tuk é um táxi de três rodas.
    Mi masaje es famoso en todo el mundo. | Minha massagem é famosa no mundo inteiro.
    Mi capital es Bangkok. | Minha capital é Bangkok.`),
])
