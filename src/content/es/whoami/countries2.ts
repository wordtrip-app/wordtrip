import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Países 2 (shop deck, 🥨 Do dia a dia).
// The slug gives the flag (en/whoami/flags.ts). Each line: the clue | its Portuguese translation.

export const COUNTRIES_2 = cards('countries-2', [
  card('new-zealand', 'Nueva Zelanda', 'Nova Zelândia', ['Nueva Zelandia'], `
    Mi nombre viene de una región de los Países Bajos. | Meu nome vem de uma região dos Países Baixos.
    El primer hombre en la cima del Everest, Hillary, era de aquí. | O primeiro homem no topo do Everest, Hillary, era daqui.
    El salto en bungee comercial empezó en uno de mis puentes. | O bungee jump comercial começou numa das minhas pontes.
    Soy uno de los primeros países en ver el sol cada día. | Sou um dos primeiros países a ver o sol a cada dia.
    Un pájaro sin alas grandes y una fruta comparten nombre aquí. | Um pássaro sem asas grandes e uma fruta têm o mesmo nome aqui.
    El haka da miedo antes de los partidos. | O haka dá medo antes dos jogos.
    La Comarca de los hobbits se filmó en mis campos. | O Condado dos hobbits foi filmado nos meus campos.
    Los maoríes llegaron primero, en canoas. | Os maoris chegaram primeiro, em canoas.
    Tengo una isla Norte y una isla Sur. | Tenho uma ilha Norte e uma ilha Sul.
    Mi capital es Wellington. | Minha capital é Wellington.`),
  card('uruguay', 'Uruguay', 'Uruguai', [], `
    Mi himno dura casi seis minutos. | O meu hino dura quase seis minutos.
    Tengo más vacas que personas: casi cuatro por habitante. | Tenho mais vacas do que pessoas: quase quatro por habitante.
    Un presidente mío, José Mujica, vivía en una granja humilde. | Um presidente meu, José Mujica, morava numa chácara humilde.
    Mi carnaval dura unos cuarenta días. | Meu carnaval dura uns quarenta dias.
    El candombe se toca con tres tambores. | O candombe é tocado com três tambores.
    El chivito es un sándwich mío, no un animal. | O chivito é um sanduíche meu, não um animal.
    Eduardo Galeano y Mario Benedetti escribían aquí. | Eduardo Galeano e Mario Benedetti escreviam aqui.
    Callé el Maracaná en 1950. | Calei o Maracanã em 1950.
    Colonia del Sacramento era portuguesa. | Colônia do Sacramento era portuguesa.
    Mi capital es Montevideo. | Minha capital é Montevidéu.`),
  card('paraguay', 'Paraguay', 'Paraguai', [], `
    Tengo una marina de guerra, pero no tengo mar. | Tenho uma marinha de guerra, mas não tenho mar.
    El arpa es mi instrumento nacional. | A harpa é o meu instrumento nacional.
    Los jesuitas construyeron misiones en mis tierras. | Os jesuítas construíram missões nas minhas terras.
    El Chaco ocupa más de la mitad de mí, pero casi nadie vive allí. | O Chaco ocupa mais da metade de mim, mas quase ninguém mora lá.
    La gente toma tereré, con agua fría. | As pessoas tomam tereré, com água gelada.
    La sopa aquí es sólida, como una torta de maíz. | A sopa aqui é sólida, como um bolo de milho.
    Mi moneda lleva el nombre de un pueblo indígena: el guaraní. | Minha moeda leva o nome de um povo indígena: o guarani.
    Una guerra contra tres vecinos mató a gran parte de mis hombres. | Uma guerra contra três vizinhos matou grande parte dos meus homens.
    Comparto con Brasil la represa de Itaipú. | Divido com o Brasil a usina de Itaipu.
    Mi capital es Asunción. | Minha capital é Assunção.`),
  card('bolivia', 'Bolivia', 'Bolívia', [], `
    Tengo 37 idiomas oficiales. | Tenho 37 idiomas oficiais.
    La plata de Potosí hizo rica a España. | A prata de Potosí enriqueceu a Espanha.
    El Che Guevara murió en uno de mis pueblos. | Che Guevara morreu numa das minhas aldeias.
    Las cholitas llevan sombrero y falda ancha. | As cholitas usam chapéu e saia larga.
    Los teleféricos son el transporte público de una ciudad mía. | Os teleféricos são o transporte público de uma cidade minha.
    Mis equipos ganan en casa porque al rival le falta el aire. | Meus times ganham em casa porque falta ar ao rival.
    La diablada se baila en el carnaval de Oruro. | A diablada é dançada no carnaval de Oruro.
    Santa Cruz de la Sierra es mi ciudad más grande. | Santa Cruz de la Sierra é a minha maior cidade.
    El salar más grande del mundo es mío. | O maior deserto de sal do mundo é meu.
    La Paz es la sede de mi gobierno. | La Paz é a sede do meu governo.`),
  card('venezuela', 'Venezuela', 'Venezuela', [], `
    Sobre mi lago Maracaibo hay rayos casi todas las noches. | Sobre o meu lago Maracaibo há raios quase todas as noites.
    El Libertador nació aquí en 1783. | O Libertador nasceu aqui em 1783.
    Andrés Bello, el de la gramática, era de aquí. | Andrés Bello, o da gramática, era daqui.
    Las hallacas se comen en Navidad. | As hallacas são comidas no Natal.
    El joropo es mi baile, con arpa y maracas. | O joropo é a minha dança, com harpa e maracas.
    Un explorador vio casas sobre el agua y pensó en Italia. | Um explorador viu casas sobre a água e pensou na Itália.
    Mis reinas de belleza ganan muchos concursos. | Minhas rainhas da beleza ganham muitos concursos.
    Hugo Chávez me gobernó catorce años. | Hugo Chávez me governou por catorze anos.
    Tengo muchísimo petróleo y frontera con Roraima. | Tenho muitíssimo petróleo e fronteira com Roraima.
    Mi capital es Caracas. | Minha capital é Caracas.`),
  card('ecuador', 'Ecuador', 'Equador', [], `
    Todos creen que mi sombrero de paja toquilla es de otro país. | Todos acham que o meu chapéu de palha toquilla é de outro país.
    El Chimborazo es mi montaña más alta. | O Chimborazo é a minha montanha mais alta.
    El mercado de Otavalo vende tejidos de colores. | O mercado de Otavalo vende tecidos coloridos.
    No tengo frontera con Brasil, y eso es raro en mi continente. | Não tenho fronteira com o Brasil, e isso é raro no meu continente.
    La gente mayor recuerda el sucre, mi antigua moneda. | As pessoas mais velhas se lembram do sucre, a minha antiga moeda.
    Hago rosas que viajan por todo el mundo. | Faço rosas que viajam pelo mundo todo.
    Guayaquil es mi gran puerto. | Guaiaquil é o meu grande porto.
    Las tortugas gigantes viven en mis islas. | As tartarugas gigantes vivem nas minhas ilhas.
    Mi nombre es una línea que divide el planeta. | Meu nome é uma linha que divide o planeta.
    Mi capital es Quito. | Minha capital é Quito.`),
  card('sweden', 'Suecia', 'Suécia', [], `
    Alfred Nobel, el inventor de la dinamita, era de aquí. | Alfred Nobel, o inventor da dinamite, era daqui.
    Existe un hotel de hielo en mi norte. | Existe um hotel de gelo no meu norte.
    El síndrome de los rehenes lleva el nombre de mi capital. | A síndrome dos reféns leva o nome da minha capital.
    La pausa del café se llama fika. | A pausa do café se chama fika.
    Pippi Calzaslargas es mi niña más famosa. | Píppi Meialonga é a minha menina mais famosa.
    Los padres tienen muchos meses libres con el bebé. | Os pais têm muitos meses de licença com o bebê.
    Zlatan Ibrahimović jugaba para mí. | Zlatan Ibrahimović jogava por mim.
    "Dancing Queen" es una canción de aquí. | "Dancing Queen" é uma música daqui.
    Mis muebles vienen en cajas, con instrucciones. | Meus móveis vêm em caixas, com instruções.
    Mi capital es Estocolmo. | Minha capital é Estocolmo.`),
  card('norway', 'Noruega', 'Noruega', [], `
    El bacalao que comen en Brasil muchas veces viene de mí. | O bacalhau que se come no Brasil muitas vezes vem de mim.
    La guardia de mi rey tiene un pingüino caballero en Escocia. | A guarda do meu rei tem um pinguim cavaleiro na Escócia.
    Roald Amundsen llegó primero al Polo Sur. | Roald Amundsen chegou primeiro ao Polo Sul.
    El Grito, de Munch, se pintó aquí. | O Grito, de Munch, foi pintado aqui.
    Casi todos los carros nuevos son eléctricos. | Quase todos os carros novos são elétricos.
    Dije dos veces "no" a la Unión Europea. | Disse duas vezes "não" à União Europeia.
    Erling Haaland mete goles para mí. | Erling Haaland faz gols por mim.
    En Svalbard hay más osos que personas. | Em Svalbard há mais ursos do que pessoas.
    El mar entra en mis montañas por los fiordos. | O mar entra nas minhas montanhas pelos fiordes.
    Mi capital es Oslo. | Minha capital é Oslo.`),
  card('denmark', 'Dinamarca', 'Dinamarca', [], `
    El rey Harald Blåtand, de aquí, le dio su nombre al Bluetooth. | O rei Harald Blåtand, daqui, deu o nome ao Bluetooth.
    Hamlet vive en uno de mis castillos. | Hamlet mora num dos meus castelos.
    Los padres dejan el cochecito del bebé fuera del café. | Os pais deixam o carrinho do bebê fora do café.
    Un puente larguísimo me une con Suecia. | Uma ponte compridíssima me liga à Suécia.
    Tengo unas 400 islas con nombre. | Tenho umas 400 ilhas com nome.
    El viento me da mucha electricidad. | O vento me dá muita eletricidade.
    El patito feo se escribió aquí. | O Patinho Feio foi escrito aqui.
    Groenlandia es parte de mi reino. | A Groenlândia faz parte do meu reino.
    Los ladrillos de juguete más famosos son míos. | Os tijolinhos de brinquedo mais famosos são meus.
    Mi capital es Copenhague. | Minha capital é Copenhague.`),
  card('finland', 'Finlandia', 'Finlândia', [], `
    Hay un campeonato de cargar a la esposa. | Há um campeonato de carregar a esposa.
    Mis escuelas son famosas por ser muy buenas. | Minhas escolas são famosas por serem muito boas.
    Entré en la OTAN en 2023. | Entrei na OTAN em 2023.
    La gente toma más café aquí que casi en cualquier lugar. | As pessoas tomam mais café aqui do que em quase qualquer lugar.
    Los Mumin son personajes de aquí. | Os Moomins são personagens daqui.
    Una multa de tráfico depende de lo que ganas. | Uma multa de trânsito depende de quanto você ganha.
    Kimi Räikkönen corría en Fórmula 1 y casi no hablaba. | Kimi Räikkönen corria na Fórmula 1 e quase não falava.
    Hay más de dos millones de saunas. | Há mais de dois milhões de saunas.
    Papá Noel tiene su oficina en mi Laponia. | O Papai Noel tem seu escritório na minha Lapônia.
    Mi capital es Helsinki. | Minha capital é Helsinque.`),
  card('iceland', 'Islandia', 'Islândia', [], `
    Una carretera se movió para no molestar a los elfos. | Uma estrada foi desviada para não incomodar os elfos.
    Los libros son el regalo favorito de Navidad. | Os livros são o presente favorito de Natal.
    La guía de teléfonos usaba el nombre, no el apellido. | A lista telefônica usava o nome, não o sobrenome.
    En 2010, uno de mis volcanes paró los aviones de Europa. | Em 2010, um dos meus vulcões parou os aviões da Europa.
    Dos continentes se separan en mi suelo. | Dois continentes se separam no meu solo.
    Los vikingos llegaron aquí en el siglo IX. | Os vikings chegaram aqui no século IX.
    Mis caballos son pequeños y peludos. | Meus cavalos são pequenos e peludos.
    La palabra "géiser" viene de mi idioma. | A palavra "gêiser" vem do meu idioma.
    Soy una isla de hielo y fuego, con auroras boreales. | Sou uma ilha de gelo e fogo, com auroras boreais.
    Mi capital es Reikiavik. | Minha capital é Reykjavík.`),
  card('belgium', 'Bélgica', 'Bélgica', [], `
    Una vez pasé 541 días sin gobierno. | Uma vez passei 541 dias sem governo.
    Napoleón perdió en Waterloo, uno de mis pueblos. | Napoleão perdeu em Waterloo, uma das minhas cidadezinhas.
    El saxofón lo inventó un hombre de aquí. | O saxofone foi inventado por um homem daqui.
    Los diamantes del mundo pasan por Amberes. | Os diamantes do mundo passam pela Antuérpia.
    El detective Hércules Poirot es de mi país. | O detetive Hercule Poirot é do meu país.
    Mis flamencos no son aves ni bailarines: hablan neerlandés. | Meus flamengos não são aves nem um time: falam holandês.
    Los monjes hacen algunas de mis cervezas. | Os monges fazem algumas das minhas cervejas.
    Eliminé a Brasil en el Mundial de 2018. | Eliminei o Brasil na Copa de 2018.
    Los pitufos y los bombones son míos. | Os Smurfs e os bombons são meus.
    Mi capital es Bruselas. | Minha capital é Bruxelas.`),
  card('austria', 'Austria', 'Áustria', [], `
    La primera emperatriz de Brasil nació en mi corte. | A primeira imperatriz do Brasil nasceu na minha corte.
    Freud escuchaba a sus pacientes aquí. | Freud ouvia os seus pacientes aqui.
    Red Bull tiene su casa en mí. | A Red Bull tem a sua sede em mim.
    La emperatriz Sissi vivía en mis palacios. | A imperatriz Sissi vivia nos meus palácios.
    El Danubio azul es un vals de aquí. | O Danúbio Azul é uma valsa daqui.
    El Concierto de Año Nuevo se ve en todo el mundo. | O Concerto de Ano-Novo é visto no mundo todo.
    Muchos me confunden con un país lleno de canguros. | Muitos me confundem com um país cheio de cangurus.
    Mozart nació en Salzburgo. | Mozart nasceu em Salzburgo.
    Hablo alemán, pero no soy Alemania. | Falo alemão, mas não sou a Alemanha.
    Mi capital es Viena. | Minha capital é Viena.`),
  card('poland', 'Polonia', 'Polônia', [], `
    Copérnico, que movió la Tierra, nació aquí. | Copérnico, que moveu a Terra, nasceu aqui.
    Desaparecí del mapa durante 123 años. | Desapareci do mapa durante 123 anos.
    La Segunda Guerra Mundial empezó conmigo. | A Segunda Guerra Mundial começou comigo.
    Tengo una mina de sal con capillas y lámparas. | Tenho uma mina de sal com capelas e lustres.
    Lech Wałęsa pasó de electricista a presidente. | Lech Wałęsa passou de eletricista a presidente.
    Robert Lewandowski mete goles para mí. | Robert Lewandowski faz gols por mim.
    El brujo de The Witcher viene de mis libros. | O bruxo de The Witcher vem dos meus livros.
    Karol Wojtyła salió de aquí para ser papa. | Karol Wojtyła saiu daqui para ser papa.
    Mi bandera tiene solo blanco arriba y rojo abajo. | Minha bandeira tem só branco em cima e vermelho embaixo.
    Mi capital es Varsovia. | Minha capital é Varsóvia.`),
  card('morocco', 'Marruecos', 'Marrocos', [], `
    Las cabras suben a los árboles en mi sur. | As cabras sobem nas árvores no meu sul.
    La ciudad de Chauen está pintada de azul. | A cidade de Chefchaouen é pintada de azul.
    Ceuta y Melilla, ciudades españolas, me tocan. | Ceuta e Melilla, cidades espanholas, encostam em mim.
    Eliminé a España y a Portugal en un mismo Mundial. | Eliminei a Espanha e Portugal numa mesma Copa.
    El té se sirve con menta y desde muy alto. | O chá é servido com hortelã e bem do alto.
    Los encantadores de serpientes están en la plaza de Marrakech. | Os encantadores de serpentes ficam na praça de Marrakech.
    Mi casa tradicional con patio se llama riad. | Minha casa tradicional com pátio se chama riad.
    Humphrey Bogart hizo famosa a Casablanca. | Humphrey Bogart deixou Casablanca famosa.
    Desde Tarifa, en España, se me ve al otro lado del mar. | De Tarifa, na Espanha, dá para me ver do outro lado do mar.
    Mi capital es Rabat. | Minha capital é Rabat.`),
  card('kenya', 'Kenia', 'Quênia', ['Kenya'], `
    Aquí la gente paga con el celular desde 2007. | Aqui as pessoas pagam com o celular desde 2007.
    Wangari Maathai plantó millones de árboles y ganó el Nobel. | Wangari Maathai plantou milhões de árvores e ganhou o Nobel.
    Una princesa inglesa se convirtió en reina en uno de mis árboles. | Uma princesa inglesa virou rainha numa das minhas árvores.
    Los masáis saltan muy alto. | Os massais pulam muito alto.
    La frase "Hakuna matata" viene de mi idioma. | A frase "Hakuna matata" vem do meu idioma.
    Eliud Kipchoge corrió un maratón en menos de dos horas. | Eliud Kipchoge correu uma maratona em menos de duas horas.
    Hay un parque con leones junto a la capital. | Há um parque com leões ao lado da capital.
    Hago mucho té y mucho café. | Faço muito chá e muito café.
    La película África mía cuenta una historia de aquí. | O filme Entre Dois Amores conta uma história daqui.
    Mi capital es Nairobi. | Minha capital é Nairóbi.`),
  card('nigeria', 'Nigeria', 'Nigéria', [], `
    Los yorubas de aquí llevaron sus orishas a Brasil y a Cuba. | Os iorubás daqui levaram seus orixás para o Brasil e para Cuba.
    Wole Soyinka fue el primer africano negro con el Nobel de Literatura. | Wole Soyinka foi o primeiro africano negro com o Nobel de Literatura.
    Nacen más gemelos aquí que en casi cualquier lugar. | Nascem mais gêmeos aqui do que em quase qualquer lugar.
    Mi selección se llama "las Súper Águilas". | Minha seleção se chama "as Super Águias".
    El afrobeat de Fela Kuti salió de aquí. | O afrobeat de Fela Kuti saiu daqui.
    Chimamanda Ngozi Adichie escribe sobre mí. | Chimamanda Ngozi Adichie escreve sobre mim.
    El acarajé de Bahía es primo de mi akara. | O acarajé da Bahia é primo do meu akará.
    Lagos es enorme y ruidosa. | Lagos é enorme e barulhenta.
    Soy el país más poblado de África. | Sou o país mais populoso da África.
    Mi capital es Abuya. | Minha capital é Abuja.`),
  card('israel', 'Israel', 'Israel', [], `
    El riego por goteo moderno se desarrolló aquí. | A irrigação por gotejamento moderna foi desenvolvida aqui.
    Las mujeres también hacen el servicio militar. | As mulheres também fazem o serviço militar.
    Le ofrecieron a Einstein ser mi presidente. | Ofereceram a Einstein ser o meu presidente.
    Mi alfabeto se escribe de derecha a izquierda. | Meu alfabeto se escreve da direita para a esquerda.
    Los kibutz son comunidades del campo. | Os kibutzim são comunidades do campo.
    Waze nació aquí. | O Waze nasceu aqui.
    La gente deja papelitos con oraciones en un muro. | As pessoas deixam papeizinhos com orações num muro.
    Nazaret y el lago de Galilea están en mí. | Nazaré e o mar da Galileia ficam em mim.
    El conflicto con los palestinos dura décadas. | O conflito com os palestinos dura décadas.
    La estrella de David está en mi bandera. | A estrela de Davi está na minha bandeira.`),
  card('saudi-arabia', 'Arabia Saudita', 'Arábia Saudita', ['Arabia Saudí'], `
    No hay ríos en mi territorio. | Não há rios no meu território.
    Mi bandera nunca baja a media asta. | Minha bandeira nunca fica a meio mastro.
    El rey es también guardián de dos mezquitas santas. | O rei também é guardião de duas mesquitas sagradas.
    Los cines volvieron a abrir en 2018. | Os cinemas voltaram a abrir em 2018.
    Quiero construir una ciudad en línea recta, en el desierto. | Quero construir uma cidade em linha reta, no deserto.
    Le gané a la Argentina en el Mundial de 2022. | Ganhei da Argentina na Copa de 2022.
    El oro negro me hizo rico. | O ouro negro me deixou rico.
    Neymar vino a jugar aquí en 2023. | Neymar veio jogar aqui em 2023.
    La Meca y Medina están en mí. | Meca e Medina ficam em mim.
    Mi capital es Riad. | Minha capital é Riad.`),
  card('united-arab-emirates', 'Emiratos Árabes Unidos', 'Emirados Árabes Unidos', ['Emiratos', 'Los Emiratos', 'EAU', 'Emiratos Árabes'], `
    Nací como país en 1971. | Nasci como país em 1971.
    Mandé una sonda a Marte llamada Esperanza. | Mandei uma sonda a Marte chamada Esperança.
    Tuve un ministro de Inteligencia Artificial antes que nadie. | Tive um ministro de Inteligência Artificial antes de todos.
    La policía tiene carros de lujo. | A polícia tem carros de luxo.
    El Louvre tiene un museo hermano aquí. | O Louvre tem um museu irmão aqui.
    Los halcones viajan en avión con pasaporte. | Os falcões viajam de avião com passaporte.
    Antes del petróleo, mi gente buscaba perlas. | Antes do petróleo, a minha gente procurava pérolas.
    Tengo un hotel en forma de vela de barco. | Tenho um hotel em forma de vela de barco.
    Dubái es mi ciudad más grande. | Dubai é a minha maior cidade.
    Mi capital es Abu Dabi. | Minha capital é Abu Dhabi.`),
  card('vietnam', 'Vietnam', 'Vietnã', ['Viet Nam'], `
    Uso el alfabeto latino gracias a unos misioneros. | Uso o alfabeto latino graças a uns missionários.
    Hay un café mío con huevo batido. | Há um café meu com ovo batido.
    Una de las cuevas más grandes del mundo, Son Doong, está aquí. | Uma das maiores cavernas do mundo, Son Doong, fica aqui.
    La gente lleva un sombrero en forma de cono. | As pessoas usam um chapéu em forma de cone.
    Mi sándwich, el banh mi, usa pan francés. | Meu sanduíche, o banh mi, usa pão francês.
    Los túneles de Cu Chi escondían a los soldados. | Os túneis de Cu Chi escondiam os soldados.
    Hoi An se llena de faroles de colores. | Hoi An se enche de lanternas coloridas.
    La película Apocalypse Now habla de mi guerra. | O filme Apocalypse Now fala da minha guerra.
    Vencí a Francia y después a Estados Unidos. | Venci a França e depois os Estados Unidos.
    Mi capital es Hanói. | Minha capital é Hanói.`),
  card('indonesia', 'Indonesia', 'Indonésia', [], `
    La explosión del Krakatoa se oyó a miles de kilómetros. | A explosão do Krakatoa foi ouvida a milhares de quilômetros.
    La flor más grande del mundo huele muy mal y crece aquí. | A maior flor do mundo cheira muito mal e cresce aqui.
    El café más caro pasa por la barriga de un animal. | O café mais caro passa pela barriga de um animal.
    El templo budista de Borobudur es enorme. | O templo budista de Borobudur é enorme.
    El nasi goreng es arroz frito con huevo. | O nasi goreng é arroz frito com ovo.
    El batik es mi tela tradicional. | O batik é o meu tecido tradicional.
    Los dragones de Komodo son de verdad. | Os dragões-de-komodo são de verdade.
    Soy el archipiélago más grande del mundo. | Sou o maior arquipélago do mundo.
    Los surfistas van a la isla de Bali. | Os surfistas vão à ilha de Bali.
    Yakarta es mi ciudad más grande. | Jacarta é a minha maior cidade.`),
  card('philippines', 'Filipinas', 'Filipinas', ['Las Filipinas'], `
    Mi Navidad empieza en septiembre. | Meu Natal começa em setembro.
    Magallanes murió aquí, en 1521. | Magalhães morreu aqui, em 1521.
    Imelda Marcos tenía miles de zapatos. | Imelda Marcos tinha milhares de sapatos.
    En mi idioma, "mesa" y "zapatos" se parecen al español. | No meu idioma, "mesa" e "sapatos" se parecem com o espanhol.
    El karaoke es una pasión nacional. | O karaokê é uma paixão nacional.
    El boxeador Manny Pacquiao fue senador. | O boxeador Manny Pacquiao foi senador.
    Los jeepneys son autobuses muy decorados. | Os jeepneys são ônibus muito enfeitados.
    Muchos de mis apellidos son García o Santos. | Muitos dos meus sobrenomes são García ou Santos.
    Fui de España durante más de 300 años. | Fui da Espanha por mais de 300 anos.
    Mi capital es Manila. | Minha capital é Manila.`),
  card('singapore', 'Singapur', 'Singapura', [], `
    Me echaron de otro país en 1965. | Fui expulso de outro país em 1965.
    Mi nombre quiere decir "ciudad del león", pero no hay leones. | Meu nome quer dizer "cidade do leão", mas não há leões.
    No tirar la cadena del baño tiene multa. | Não dar descarga no banheiro dá multa.
    Comes en la calle por poco dinero, con estrella Michelin. | Você come na rua por pouco dinheiro, com estrela Michelin.
    Comprar un carro aquí cuesta una fortuna. | Comprar um carro aqui custa uma fortuna.
    Un hotel tiene una piscina en el techo, a 200 metros. | Um hotel tem uma piscina no terraço, a 200 metros.
    El aeropuerto tiene una cascada por dentro. | O aeroporto tem uma cachoeira por dentro.
    La fruta durián está prohibida en el metro. | A fruta durião é proibida no metrô.
    Soy una isla pequeña y muy rica de Asia. | Sou uma ilha pequena e muito rica da Ásia.
    Soy al mismo tiempo ciudad y país, junto a Malasia. | Sou ao mesmo tempo cidade e país, ao lado da Malásia.`),
  card('dominican-republic', 'República Dominicana', 'República Dominicana', ['Dominicana'], `
    Mi bandera tiene una Biblia en el centro. | Minha bandeira tem uma Bíblia no centro.
    La primera universidad de América se fundó aquí. | A primeira universidade da América foi fundada aqui.
    El dictador Trujillo le puso su nombre a la capital. | O ditador Trujillo pôs o próprio nome na capital.
    Las hermanas Mirabal eran "las mariposas". | As irmãs Mirabal eram "as borboletas".
    El larimar es una piedra azul muy mía. | O larimar é uma pedra azul muito minha.
    Las ballenas jorobadas vienen a Samaná. | As baleias-jubarte vêm a Samaná.
    Mi plato de cada día se llama "la bandera". | Meu prato de cada dia se chama "a bandeira".
    Juan Luis Guerra canta "Ojalá que llueva café". | Juan Luis Guerra canta "Ojalá que llueva café".
    La bachata y el merengue son de aquí. | A bachata e o merengue são daqui.
    Mi capital es Santo Domingo. | Minha capital é São Domingos.`),
  card('costa-rica', 'Costa Rica', 'Costa Rica', [], `
    Mis esferas de piedra son un misterio. | Minhas esferas de pedra são um mistério.
    El presidente Óscar Arias ganó el Nobel de la Paz. | O presidente Óscar Arias ganhou o Nobel da Paz.
    El desayuno se llama gallo pinto y no lleva pollo. | O café da manhã se chama gallo pinto e não leva frango.
    Keylor Navas es mi portero más famoso. | Keylor Navas é o meu goleiro mais famoso.
    En Nicoya, mucha gente llega a los cien años. | Em Nicoya, muita gente chega aos cem anos.
    Las tortugas ponen huevos en Tortuguero. | As tartarugas põem ovos em Tortuguero.
    Cambié mis soldados por maestros. | Troquei meus soldados por professores.
    Las ranas de colores viven en mis bosques. | As rãs coloridas vivem nas minhas florestas.
    Mi gente saluda diciendo "¡pura vida!". | Minha gente se cumprimenta dizendo "¡pura vida!".
    Mi capital es San José. | Minha capital é San José.`),
  card('panama', 'Panamá', 'Panamá', [], `
    Balboa vio el Pacífico desde aquí en 1513. | Balboa viu o Pacífico daqui em 1513.
    Los gunas viven en islas y cosen molas de colores. | Os gunas vivem em ilhas e costuram molas coloridas.
    Un general mío, Noriega, terminó preso en Miami. | Um general meu, Noriega, acabou preso em Miami.
    Unos "papeles" con mi nombre mostraron el dinero escondido de los ricos. | Uns "papéis" com o meu nome mostraram o dinheiro escondido dos ricos.
    La pollera es un vestido muy adornado. | A pollera é um vestido muito enfeitado.
    Mi capital tiene rascacielos y, muy cerca, selva. | Minha capital tem arranha-céus e, bem perto, selva.
    Desde un volcán mío ves dos océanos. | De um vulcão meu você vê dois oceanos.
    Un sombrero famoso lleva mi nombre, pero no es de aquí. | Um chapéu famoso leva o meu nome, mas não é daqui.
    Estoy entre Colombia y Costa Rica. | Fico entre a Colômbia e a Costa Rica.
    Los barcos cruzan mi canal. | Os navios cruzam o meu canal.`),
  card('ukraine', 'Ucrania', 'Ucrânia', [], `
    El metro de mi capital tiene una de las estaciones más profundas del mundo. | O metrô da minha capital tem uma das estações mais profundas do mundo.
    Clarice Lispector nació en uno de mis pueblos. | Clarice Lispector nasceu num dos meus povoados.
    La gente pinta huevos con dibujos muy finos. | As pessoas pintam ovos com desenhos muito finos.
    El futbolista Shevchenko era de aquí. | O jogador Shevchenko era daqui.
    El girasol es mi flor. | O girassol é a minha flor.
    Mi presidente era un comediante de la televisión. | Meu presidente era um comediante da televisão.
    Prípiat es una ciudad vacía desde 1986. | Pripyat é uma cidade vazia desde 1986.
    Rusia tomó Crimea en 2014. | A Rússia tomou a Crimeia em 2014.
    Mi bandera es el cielo azul sobre el trigo amarillo. | Minha bandeira é o céu azul sobre o trigo amarelo.
    Mi capital es Kiev. | Minha capital é Kiev.`),
  card('czech-republic', 'República Checa', 'República Tcheca', ['Chequia'], `
    La palabra "robot" salió de una obra de teatro de aquí. | A palavra "robô" saiu de uma peça de teatro daqui.
    Las personas salían volando por las ventanas por política. | As pessoas saíam voando pelas janelas por causa da política.
    El bisabuelo de Juscelino Kubitschek era de mis tierras. | O bisavô de Juscelino Kubitschek era das minhas terras.
    Una iglesia está decorada con huesos humanos. | Uma igreja é decorada com ossos humanos.
    Mendel cruzó guisantes aquí y descubrió la genética. | Mendel cruzou ervilhas aqui e descobriu a genética.
    Martina Navratilova nació aquí. | Martina Navratilova nasceu aqui.
    La revolución de 1989 fue "de terciopelo". | A revolução de 1989 foi "de veludo".
    Bohemia es mi región más conocida. | A Boêmia é a minha região mais conhecida.
    Antes me llamaba igual que Eslovaquia, todo junto. | Antes eu e a Eslováquia tínhamos um nome só, tudo junto.
    Mi capital es Praga. | Minha capital é Praga.`),
  card('hungary', 'Hungría', 'Hungria', [], `
    El bolígrafo lo inventó un hombre de aquí, que vivió en la Argentina. | A caneta esferográfica foi inventada por um homem daqui, que viveu na Argentina.
    Mi gente pone el apellido antes del nombre. | Minha gente põe o sobrenome antes do nome.
    La gente juega al ajedrez dentro del agua caliente. | As pessoas jogam xadrez dentro da água quente.
    Puskás metía goles con la zurda. | Puskás fazia gols com a esquerda.
    Los magiares llegaron a caballo desde el este. | Os magiares chegaram a cavalo do leste.
    El mago Houdini nació aquí. | O mágico Houdini nasceu aqui.
    El pimentón rojo va en todos mis platos. | A páprica vermelha vai em todos os meus pratos.
    Un cubo de colores, muy difícil, es mío. | Um cubo colorido, muito difícil, é meu.
    El goulash calienta mi invierno. | O goulash esquenta o meu inverno.
    Mi capital es Budapest. | Minha capital é Budapeste.`),
])
