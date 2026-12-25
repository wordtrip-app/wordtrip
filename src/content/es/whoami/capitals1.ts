import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Capitais 1 (shop deck, ☕ Especiais): the best-known capitals.
// The slug is the country's, so the flag comes from en/whoami/flags.ts. Each line: the clue | its
// Portuguese translation.

export const CAPITALS_1 = cards('capitals-1', [
  card('brazil', 'Brasilia', 'Brasília', [], `
    Un santo italiano, Don Bosco, soñó conmigo antes de que yo existiera. | Um santo italiano, Dom Bosco, sonhou comigo antes de eu existir.
    Mis direcciones son números y letras, no nombres. | Meus endereços são números e letras, não nomes.
    La Unesco me protege, aunque soy muy joven. | A Unesco me protege, embora eu seja muito jovem.
    Lucio Costa dibujó mi plano. | Lucio Costa desenhou o meu plano.
    Los trabajadores que me construyeron se llamaban candangos. | Os trabalhadores que me construíram se chamavam candangos.
    El presidente vive en el Palacio de la Alvorada. | O presidente mora no Palácio da Alvorada.
    En invierno, mi aire es muy seco. | No inverno, o meu ar é muito seco.
    Juscelino Kubitschek me inauguró. | Juscelino Kubitschek me inaugurou.
    Río de Janeiro perdió su puesto por mí. | O Rio de Janeiro perdeu o posto por minha causa.
    Soy la capital de Brasil. | Sou a capital do Brasil.`),
  card('argentina', 'Buenos Aires', 'Buenos Aires', [], `
    Me fundaron dos veces. | Fui fundada duas vezes.
    Una librería mía está dentro de un teatro. | Uma livraria minha fica dentro de um teatro.
    Borges escribió que me juzga tan eterna como el agua y el aire. | Borges escreveu que me julga tão eterna quanto a água e o ar.
    Tengo más psicólogos por habitante que casi nadie. | Tenho mais psicólogos por habitante do que quase ninguém.
    En el cementerio de la Recoleta está Evita. | No cemitério da Recoleta está Evita.
    El teatro Colón tiene un sonido perfecto. | O teatro Colón tem um som perfeito.
    Las Madres caminan los jueves en la Plaza de Mayo. | As Mães caminham às quintas na Praça de Maio.
    El Obelisco está en la avenida 9 de Julio. | O Obelisco fica na avenida 9 de Julio.
    El tango nació en mis barrios del puerto. | O tango nasceu nos meus bairros do porto.
    Soy la capital de la Argentina. | Sou a capital da Argentina.`),
  card('united-states', 'Washington', 'Washington', ['Washington D. C.', 'Washington DC'], `
    Un francés, L'Enfant, dibujó mis calles. | Um francês, L'Enfant, desenhou as minhas ruas.
    Los ingleses me quemaron en 1814. | Os ingleses me queimaram em 1814.
    Mis placas de carro protestan por los impuestos. | As placas dos meus carros protestam contra os impostos.
    Martin Luther King contó aquí su sueño. | Martin Luther King contou aqui o seu sonho.
    El caso Watergate empezó en uno de mis edificios. | O caso Watergate começou num dos meus prédios.
    El río Potomac pasa por mí. | O rio Potomac passa por mim.
    La biblioteca del Congreso es la más grande del mundo. | A biblioteca do Congresso é a maior do mundo.
    Lincoln está sentado aquí, en mármol. | Lincoln está sentado aqui, em mármore.
    En mi avenida Pennsylvania, 1600, vive el presidente. | Na minha avenida Pennsylvania, 1600, mora o presidente.
    Soy la capital de Estados Unidos. | Sou a capital dos Estados Unidos.`),
  card('canada', 'Ottawa', 'Ottawa', [], `
    Antes me llamaba Bytown. | Antes me chamava Bytown.
    Mi festival de invierno, Winterlude, tiene esculturas de hielo. | Meu festival de inverno, Winterlude, tem esculturas de gelo.
    Una princesa de los Países Bajos nació aquí durante la guerra. | Uma princesa dos Países Baixos nasceu aqui durante a guerra.
    Una masa frita, "cola de castor", es mi dulce. | Uma massa frita, "rabo de castor", é o meu doce.
    Del otro lado del río ya se habla francés. | Do outro lado do rio já se fala francês.
    En invierno, mi canal es una pista de patinaje enorme. | No inverno, o meu canal é uma pista de patinação enorme.
    Millones de tulipanes me visitan en mayo. | Milhões de tulipas me enfeitam em maio.
    El Parlamento tiene una Torre de la Paz. | O Parlamento tem uma Torre da Paz.
    Muchos creen que mi puesto es de Toronto. | Muitos acham que o meu posto é de Toronto.
    Soy la capital de Canadá. | Sou a capital do Canadá.`),
  card('mexico', 'Ciudad de México', 'Cidade do México', ['CDMX', 'México D. F.', 'México DF'], `
    Me hundo unos centímetros cada año. | Afundo alguns centímetros por ano.
    Antes me llamaba Tenochtitlan. | Antes me chamava Tenochtitlán.
    En Xochimilco paseas en barcas de colores. | Em Xochimilco você passeia em barcos coloridos.
    Un águila sobre un cactus decidió mi lugar. | Uma águia sobre um cacto decidiu o meu lugar.
    La Casa Azul de Frida está en Coyoacán. | A Casa Azul de Frida fica em Coyoacán.
    Mis taxis viejos eran escarabajos verdes. | Meus táxis antigos eram Fuscas verdes.
    En 1985 y en 2017, la tierra me golpeó el mismo día: 19 de septiembre. | Em 1985 e em 2017, a terra tremeu no mesmo dia: 19 de setembro.
    El Zócalo es una plaza gigantesca. | O Zócalo é uma praça gigantesca.
    Más de veinte millones de personas viven en mí y a mi alrededor. | Mais de vinte milhões de pessoas moram em mim e ao meu redor.
    Soy la capital del país de los mariachis. | Sou a capital do país dos mariachis.`),
  card('japan', 'Tokio', 'Tóquio', [], `
    Hasta 1868 me llamaba Edo. | Até 1868 me chamava Edo.
    Un perro fiel, Hachiko, tiene su estatua en una estación. | Um cachorro fiel, Hachiko, tem a sua estátua numa estação.
    Hay empleados que empujan a la gente dentro del metro. | Há funcionários que empurram as pessoas para dentro do metrô.
    Godzilla me destruyó muchas veces. | Godzilla me destruiu muitas vezes.
    Tengo más estrellas Michelin que París. | Tenho mais estrelas Michelin do que Paris.
    El cruce de Shibuya parece un hormiguero. | O cruzamento de Shibuya parece um formigueiro.
    Organicé los Juegos Olímpicos en 1964 y en 2021. | Sediei os Jogos Olímpicos em 1964 e em 2021.
    Akihabara es el barrio del anime y de la electrónica. | Akihabara é o bairro do anime e dos eletrônicos.
    Mi área urbana es una de las más pobladas del mundo. | A minha área urbana é uma das mais populosas do mundo.
    Soy la capital de Japón. | Sou a capital do Japão.`),
  card('china', 'Pekín', 'Pequim', ['Beijing'], `
    Mi nombre quiere decir "capital del norte". | Meu nome quer dizer "capital do norte".
    Las calles estrechas de mi centro se llaman hutongs. | As ruas estreitas do meu centro se chamam hutongs.
    Un pato laqueado lleva mi nombre. | Um pato laqueado leva o meu nome.
    Un hombre solo paró unos tanques aquí en 1989. | Um homem sozinho parou uns tanques aqui em 1989.
    Organicé Juegos de verano y de invierno. | Sediei Jogos de Verão e de Inverno.
    Un estadio mío parece un nido de pájaro. | Um estádio meu parece um ninho de pássaro.
    La gran muralla está a una hora de mí. | A grande muralha fica a uma hora de mim.
    La plaza de Tiananmén es enorme. | A praça da Paz Celestial é enorme.
    La Ciudad Prohibida era la casa del emperador. | A Cidade Proibida era a casa do imperador.
    Soy la capital de China. | Sou a capital da China.`),
  card('india', 'Nueva Delhi', 'Nova Délhi', ['Delhi'], `
    Los ingleses me construyeron para reemplazar a Calcuta. | Os ingleses me construíram para substituir Calcutá.
    El templo del Loto parece una flor de mármol. | O templo de Lótus parece uma flor de mármore.
    Mi arco recuerda a los soldados de una guerra mundial. | Meu arco lembra os soldados de uma guerra mundial.
    Un minarete de ladrillo, el Qutub Minar, mide más de setenta metros. | Um minarete de tijolo, o Qutub Minar, mede mais de setenta metros.
    Gandhi murió aquí en 1948. | Gandhi morreu aqui em 1948.
    En noviembre, mi aire es casi imposible de respirar. | Em novembro, o meu ar é quase impossível de respirar.
    Octavio Paz fue embajador de México aquí. | Octavio Paz foi embaixador do México aqui.
    Los taxis de tres ruedas son verdes y amarillos. | Os táxis de três rodas são verdes e amarelos.
    El Taj Mahal está a unas tres horas de mí. | O Taj Mahal fica a umas três horas de mim.
    Soy la capital de la India. | Sou a capital da Índia.`),
  card('france', 'París', 'Paris', [], `
    Los romanos me llamaban Lutecia. | Os romanos me chamavam de Lutécia.
    Debajo de mí hay millones de huesos en túneles. | Debaixo de mim há milhões de ossos em túneis.
    Una rata cocina en un restaurante mío, en una película. | Uma rata cozinha num restaurante meu, num filme.
    Santos Dumont voló aquí en 1906. | Santos Dumont voou aqui em 1906.
    La catedral de Notre Dame se quemó en 2019. | A catedral de Notre-Dame pegou fogo em 2019.
    Montmartre era el barrio de los pintores. | Montmartre era o bairro dos pintores.
    La Mona Lisa sonríe en uno de mis museos. | A Mona Lisa sorri num dos meus museus.
    Me llaman la Ciudad Luz. | Me chamam de Cidade Luz.
    Una torre de hierro de 1889 es mi símbolo. | Uma torre de ferro de 1889 é o meu símbolo.
    Soy la capital de Francia. | Sou a capital da França.`),
  card('italy', 'Roma', 'Roma', [], `
    Una loba alimentó a mis fundadores. | Uma loba alimentou os meus fundadores.
    Los gatos viven tranquilos entre mis ruinas. | Os gatos vivem tranquilos entre as minhas ruínas.
    Mi nombre al revés es "amor". | Meu nome ao contrário é "amor".
    Dicen que todos los caminos llevan a mí. | Dizem que todos os caminhos levam a mim.
    Las letras SPQR están en mis tapas de alcantarilla. | As letras SPQR estão nas minhas tampas de bueiro.
    Estoy sobre siete colinas. | Fico sobre sete colinas.
    Nerón miró cómo me quemaba, según la leyenda. | Nero ficou vendo eu pegar fogo, segundo a lenda.
    Tiras una moneda en la Fontana de Trevi. | Você joga uma moeda na Fontana di Trevi.
    Los gladiadores luchaban en mi Coliseo. | Os gladiadores lutavam no meu Coliseu.
    Soy la capital de Italia. | Sou a capital da Itália.`),
  card('spain', 'Madrid', 'Madri', [], `
    Mi origen es un castillo árabe junto al río Manzanares. | Minha origem é um castelo árabe ao lado do rio Manzanares.
    Tengo un templo egipcio de verdad. | Tenho um templo egípcio de verdade.
    El restaurante más antiguo del mundo, Botín, está en mí. | O restaurante mais antigo do mundo, o Botín, fica em mim.
    Un oso y un árbol, el madroño, son mi símbolo. | Um urso e uma árvore, o medronheiro, são o meu símbolo.
    Los domingos hay un mercado enorme: el Rastro. | Aos domingos há um mercado enorme: o Rastro.
    Como bocadillos de calamares sin tener mar. | Como sanduíches de lula sem ter mar.
    El parque del Retiro tiene un palacio de cristal. | O parque do Retiro tem um palácio de cristal.
    El Guernica de Picasso está en uno de mis museos. | O Guernica de Picasso está num dos meus museus.
    La Puerta del Sol es mi plaza más famosa. | A Puerta del Sol é a minha praça mais famosa.
    Soy la capital de España. | Sou a capital da Espanha.`),
  card('portugal', 'Lisboa', 'Lisboa', [], `
    Dicen que Ulises me fundó. | Dizem que Ulisses me fundou.
    El tranvía 28 sube mis cuestas con un ruido viejo. | O bonde 28 sobe as minhas ladeiras com um barulho antigo.
    Fernando Pessoa tomaba café en el Chiado. | Fernando Pessoa tomava café no Chiado.
    Un ascensor de hierro une dos barrios. | Um elevador de ferro liga dois bairros.
    El acuario más bonito de Europa está en mí, dicen. | O oceanário mais bonito da Europa fica em mim, dizem.
    Mi puente rojo se parece al de San Francisco. | Minha ponte vermelha se parece com a de San Francisco.
    El fado suena en la Alfama. | O fado toca na Alfama.
    El río Tajo llega aquí al mar. | O rio Tejo chega aqui ao mar.
    Comes unos pastelitos en Belém. | Você come uns pasteizinhos em Belém.
    Soy la capital de Portugal. | Sou a capital de Portugal.`),
  card('germany', 'Berlín', 'Berlim', [], `
    Tengo más puentes que Venecia, dicen. | Tenho mais pontes do que Veneza, dizem.
    El kebab en pan se hizo famoso en mis calles. | O kebab no pão ficou famoso nas minhas ruas.
    Jesse Owens ganó aquí cuatro oros delante de Hitler. | Jesse Owens ganhou aqui quatro ouros na frente de Hitler.
    El hombrecito verde de mis semáforos lleva sombrero. | O homenzinho verde dos meus semáforos usa chapéu.
    David Bowie vivió y grabó aquí. | David Bowie morou e gravou aqui.
    Un oso es mi símbolo y mi premio de cine. | Um urso é o meu símbolo e o meu prêmio de cinema.
    Mi Isla de los Museos guarda a Nefertiti. | Minha Ilha dos Museus guarda Nefertiti.
    La Puerta de Brandeburgo es mi postal. | O Portão de Brandemburgo é o meu cartão-postal.
    Un muro me dividió 28 años. | Um muro me dividiu por 28 anos.
    Soy la capital de Alemania. | Sou a capital da Alemanha.`),
  card('united-kingdom', 'Londres', 'Londres', [], `
    Unos cuervos deben vivir en mi torre, o caerá el reino. | Uns corvos precisam viver na minha torre, ou o reino cairá.
    Un gran incendio empezó en una panadería en 1666. | Um grande incêndio começou numa padaria em 1666.
    Sherlock Holmes vive en Baker Street. | Sherlock Holmes mora na Baker Street.
    Mi metro es el más antiguo del mundo. | Meu metrô é o mais antigo do mundo.
    Los taxis negros conocen todas mis calles de memoria. | Os táxis pretos conhecem todas as minhas ruas de cor.
    El meridiano de Greenwich pasa por mí. | O meridiano de Greenwich passa por mim.
    La gente cruza Abbey Road como los Beatles. | As pessoas atravessam a Abbey Road como os Beatles.
    El río Támesis me divide. | O rio Tâmisa me divide.
    El Big Ben da la hora. | O Big Ben dá as horas.
    Soy la capital del Reino Unido. | Sou a capital do Reino Unido.`),
  card('australia', 'Canberra', 'Camberra', [], `
    Un arquitecto de Chicago ganó el concurso para dibujarme. | Um arquiteto de Chicago ganhou o concurso para me desenhar.
    Nací porque dos ciudades rivales no se ponían de acuerdo. | Nasci porque duas cidades rivais não entravam em acordo.
    Mi nombre quizás quiere decir "lugar de encuentro". | Talvez meu nome queira dizer "lugar de encontro".
    El lago de mi centro es artificial. | O lago do meu centro é artificial.
    Los canguros comen en los jardines y los campos de golf. | Os cangurus comem nos jardins e nos campos de golfe.
    Puedes caminar sobre el techo de mi Parlamento. | Você pode andar em cima do teto do meu Parlamento.
    El Memorial de Guerra es muy visitado. | O Memorial de Guerra é muito visitado.
    No tengo playa, y eso es raro en mi país. | Não tenho praia, e isso é raro no meu país.
    Estoy entre Sídney y Melbourne. | Fico entre Sydney e Melbourne.
    Soy la capital de Australia. | Sou a capital da Austrália.`),
  card('russia', 'Moscú', 'Moscou', [], `
    Napoleón entró en mí en 1812 y me encontró en llamas. | Napoleão entrou em mim em 1812 e me encontrou em chamas.
    Una campana enorme se rompió antes de sonar. | Um sino enorme se quebrou antes de tocar.
    Siete rascacielos de Stalin se parecen mucho. | Sete arranha-céus de Stálin se parecem muito.
    Lenin sigue acostado en un mausoleo. | Lênin continua deitado num mausoléu.
    La casa de Tolstói está aquí, y es un museo. | A casa de Tolstói fica aqui, e é um museu.
    Mis estaciones de metro parecen palacios. | Minhas estações de metrô parecem palácios.
    El primer McDonald's de la Unión Soviética tuvo una fila de horas. | O primeiro McDonald's da União Soviética teve uma fila de horas.
    San Basilio tiene cúpulas como helados de colores. | São Basílio tem cúpulas como sorvetes coloridos.
    El Kremlin es el centro del poder. | O Kremlin é o centro do poder.
    Soy la capital de Rusia. | Sou a capital da Rússia.`),
  card('egypt', 'El Cairo', 'Cairo', ['Cairo'], `
    Mi nombre árabe quiere decir "la vencedora". | Meu nome árabe quer dizer "a vencedora".
    Mucha gente vive entre las tumbas de un cementerio. | Muita gente mora entre os túmulos de um cemitério.
    La universidad de Al-Azhar tiene más de mil años. | A universidade de Al-Azhar tem mais de mil anos.
    Naguib Mahfuz escribió sobre mis callejones. | Naguib Mahfuz escreveu sobre os meus becos.
    La plaza Tahrir se llenó en 2011. | A praça Tahrir se encheu em 2011.
    El bazar de Jan el-Jalili vende especias y lámparas. | O bazar de Khan el-Khalili vende especiarias e lâmpadas.
    La máscara de oro de Tutankamón estuvo décadas en un museo mío. | A máscara de ouro de Tutancâmon ficou décadas num museu meu.
    Soy una de las ciudades más grandes de África. | Sou uma das maiores cidades da África.
    Desde mis edificios se ven las pirámides. | Dos meus prédios se veem as pirâmides.
    Soy la capital de Egipto. | Sou a capital do Egito.`),
  card('chile', 'Santiago', 'Santiago', ['Santiago de Chile'], `
    Pedro de Valdivia me fundó en 1541. | Pedro de Valdivia me fundou em 1541.
    El cerro Santa Lucía es un jardín en pleno centro. | O morro Santa Lucía é um jardim em pleno centro.
    La Chascona era una casa de Neruda. | La Chascona era uma casa de Neruda.
    Mi palacio de gobierno se llama La Moneda. | Meu palácio de governo se chama La Moneda.
    En 1973, unos aviones atacaron ese palacio. | Em 1973, uns aviões atacaram esse palácio.
    El río Mapocho es marrón y rápido. | O rio Mapocho é marrom e rápido.
    La torre más alta de América del Sur es mía. | A torre mais alta da América do Sul é minha.
    En invierno, esquías a una hora de mis calles. | No inverno, você esquia a uma hora das minhas ruas.
    Comparto nombre con una ciudad de peregrinos en España. | Tenho o mesmo nome de uma cidade de peregrinos na Espanha.
    Soy la capital de Chile. | Sou a capital do Chile.`),
  card('peru', 'Lima', 'Lima', [], `
    Casi nunca llueve en mí, pero el cielo está gris medio año. | Quase nunca chove em mim, mas o céu fica cinza meio ano.
    Me llamaban la Ciudad de los Reyes. | Me chamavam de Cidade dos Reis.
    Santa Rosa, la primera santa de América, vivía aquí. | Santa Rosa, a primeira santa da América, vivia aqui.
    Mis balcones de madera cerrados son famosos. | Minhas sacadas de madeira fechadas são famosas.
    La universidad de San Marcos es de 1551. | A universidade de San Marcos é de 1551.
    Algunos de los mejores restaurantes del mundo están aquí. | Alguns dos melhores restaurantes do mundo ficam aqui.
    En portugués, mi nombre sirve para las uñas o es una fruta. | Em português, o meu nome serve para as unhas ou é uma fruta.
    En Miraflores, los parapentes vuelan sobre el Pacífico. | Em Miraflores, os parapentes voam sobre o Pacífico.
    El Callao es mi puerto. | Callao é o meu porto.
    Soy la capital del Perú. | Sou a capital do Peru.`),
  card('colombia', 'Bogotá', 'Bogotá', [], `
    La gente aquí habla de "usted" hasta con los amigos. | As pessoas aqui se tratam por "usted" até com os amigos.
    Me llaman "la nevera" por el frío. | Me chamam de "a geladeira" por causa do frio.
    El ajiaco es mi sopa de papa y pollo. | O ajiaco é a minha sopa de batata e frango.
    Los domingos, los carros dejan mis avenidas a las bicicletas. | Aos domingos, os carros deixam as minhas avenidas para as bicicletas.
    Tengo un museo con miles de piezas de oro. | Tenho um museu com milhares de peças de ouro.
    El barrio de La Candelaria está lleno de grafitis. | O bairro de La Candelaria é cheio de grafites.
    El TransMilenio es un autobús rojo muy lleno. | O TransMilenio é um ônibus vermelho muito cheio.
    Subes al cerro de Monserrate en teleférico. | Você sobe o morro de Monserrate de teleférico.
    Estoy a 2.600 metros "más cerca de las estrellas". | Fico a 2.600 metros "mais perto das estrelas".
    Soy la capital de Colombia. | Sou a capital da Colômbia.`),
  card('greece', 'Atenas', 'Atenas', [], `
    Una diosa y un dios pelearon por mí, y ella ganó con un olivo. | Uma deusa e um deus brigaram por mim, e ela ganhou com uma oliveira.
    Sócrates bebió aquí su veneno. | Sócrates bebeu aqui o seu veneno.
    Los primeros Juegos Olímpicos modernos fueron en mí, en 1896. | Os primeiros Jogos Olímpicos modernos foram em mim, em 1896.
    Mi rival antigua era Esparta. | Minha rival antiga era Esparta.
    El Pireo es mi puerto. | O Pireu é o meu porto.
    El barrio de Plaka está lleno de tabernas. | O bairro de Plaka é cheio de tavernas.
    En el ágora se hacía política. | Na ágora se fazia política.
    Filípides corrió hasta mí con una gran noticia. | Filípides correu até mim com uma grande notícia.
    La Acrópolis se ve desde todas partes. | A Acrópole é vista de toda parte.
    Soy la capital de Grecia. | Sou a capital da Grécia.`),
  card('netherlands', 'Ámsterdam', 'Amsterdã', [], `
    Estoy construida sobre millones de postes de madera. | Sou construída sobre milhões de estacas de madeira.
    Mis casas son estrechas porque pagaban impuestos por el ancho. | Minhas casas são estreitas porque pagavam impostos pela largura.
    Cada año sacan miles de bicicletas del agua. | Todo ano tiram milhares de bicicletas da água.
    Los muebles entran por la ventana, con una cuerda. | Os móveis entram pela janela, com uma corda.
    Mi club, el Ajax, tuvo a Johan Cruyff. | Meu clube, o Ajax, teve Johan Cruyff.
    El museo de Van Gogh está en mí. | O museu de Van Gogh fica em mim.
    En algunos cafés no se vende solo café. | Em alguns cafés não se vende só café.
    Una niña escribió aquí su diario, escondida. | Uma menina escreveu aqui o seu diário, escondida.
    Tengo más de cien kilómetros de canales. | Tenho mais de cem quilômetros de canais.
    Soy la capital de los Países Bajos. | Sou a capital dos Países Baixos.`),
  card('switzerland', 'Berna', 'Berna', [], `
    La ley de mi país no dice "capital", sino "ciudad federal". | A lei do meu país não diz "capital", e sim "cidade federal".
    La gente se deja llevar por el río en verano. | As pessoas se deixam levar pelo rio no verão.
    Un ogro de piedra come niños en una fuente. | Um ogro de pedra come crianças numa fonte.
    Einstein pensó aquí la relatividad, en una oficina de patentes. | Einstein pensou aqui a relatividade, num escritório de patentes.
    El chocolate Toblerone nació en mí. | O chocolate Toblerone nasceu em mim.
    Unos osos viven junto al río Aar. | Uns ursos vivem ao lado do rio Aar.
    Mis galerías cubiertas miden seis kilómetros. | Minhas galerias cobertas medem seis quilômetros.
    La torre del reloj, el Zytglogge, tiene figuras que se mueven. | A torre do relógio, o Zytglogge, tem figuras que se movem.
    Muchos creen que mi puesto es de Zúrich o Ginebra. | Muitos acham que o meu posto é de Zurique ou Genebra.
    Soy la capital de Suiza. | Sou a capital da Suíça.`),
  card('ireland', 'Dublín', 'Dublin', [], `
    Mi nombre quiere decir "charco negro". | Meu nome quer dizer "poça negra".
    El 16 de junio, los lectores se visten como en 1904. | Em 16 de junho, os leitores se vestem como em 1904.
    La novela Ulises pasa en mis calles. | O romance Ulisses se passa nas minhas ruas.
    Un libro medieval con dibujos, el de Kells, está en mi universidad. | Um livro medieval com desenhos, o de Kells, está na minha universidade.
    Molly Malone vendía mariscos en una canción. | Molly Malone vendia mariscos numa canção.
    Un puente con forma de arpa cruza mi río. | Uma ponte em forma de harpa cruza o meu rio.
    Las puertas de mis casas son de todos los colores. | As portas das minhas casas são de todas as cores.
    Google y Facebook tienen aquí oficinas enormes. | O Google e o Facebook têm aqui escritórios enormes.
    Temple Bar es mi zona de pubs. | Temple Bar é a minha região de pubs.
    Soy la capital de Irlanda. | Sou a capital da Irlanda.`),
  card('cuba', 'La Habana', 'Havana', ['Habana'], `
    Una estatua de John Lennon se sienta en un parque mío. | Uma estátua de John Lennon fica sentada num parque meu.
    Los ingleses me ocuparon once meses y me cambiaron por Florida. | Os ingleses me ocuparam onze meses e me trocaram pela Flórida.
    La heladería Coppelia tiene filas larguísimas. | A sorveteria Coppelia tem filas compridíssimas.
    El Tropicana es un cabaret bajo las estrellas. | O Tropicana é um cabaré debaixo das estrelas.
    El daiquirí de Hemingway se bebía en el Floridita. | O daiquiri de Hemingway era bebido no Floridita.
    Mi Capitolio se parece mucho al de Washington. | Meu Capitólio se parece muito com o de Washington.
    El rostro del Che cubre un edificio de la Plaza de la Revolución. | O rosto do Che cobre um prédio da Praça da Revolução.
    Camila Cabello, que nació aquí, me canta. | Camila Cabello, que nasceu aqui, canta sobre mim.
    El Malecón recibe las olas. | O Malecón recebe as ondas.
    Soy la capital de Cuba. | Sou a capital de Cuba.`),
  card('south-korea', 'Seúl', 'Seul', [], `
    Un río llamado Cheonggyecheon volvió a nacer donde había una autopista. | Um riacho chamado Cheonggyecheon renasceu onde havia uma via expressa.
    Puedes entrar gratis a los palacios con ropa tradicional. | Você pode entrar de graça nos palácios com roupa tradicional.
    Mi metro tiene wifi rapidísimo. | Meu metrô tem wi-fi rapidíssimo.
    El río Han me parte en dos. | O rio Han me divide em duas.
    La película Parásitos muestra mis dos caras. | O filme Parasita mostra as minhas duas caras.
    Myeong-dong es el paraíso del maquillaje. | Myeong-dong é o paraíso da maquiagem.
    Los Juegos de 1988 fueron en mí. | Os Jogos de 1988 foram em mim.
    Gangnam es mi barrio rico. | Gangnam é o meu bairro rico.
    La frontera más vigilada del mundo está a unos cincuenta kilómetros. | A fronteira mais vigiada do mundo fica a uns cinquenta quilômetros.
    Soy la capital de Corea del Sur. | Sou a capital da Coreia do Sul.`),
  card('turkey', 'Ankara', 'Ancara', [], `
    La lana de unas cabras lleva una forma antigua de mi nombre. | A lã de umas cabras leva uma forma antiga do meu nome.
    Los hititas y los frigios vivieron cerca de mí. | Os hititas e os frígios viveram perto de mim.
    Un gato blanco de ojos distintos también es de aquí. | Um gato branco de olhos diferentes também é daqui.
    Me eligieron en 1923. | Fui escolhida em 1923.
    El mausoleo de Atatürk está en una colina mía. | O mausoléu de Atatürk fica numa colina minha.
    Estoy en el centro de Anatolia. | Fico no centro da Anatólia.
    No tengo mar, y mi hermana famosa tiene dos. | Não tenho mar, e a minha irmã famosa tem dois.
    Muchos turistas me saltan y van a Capadocia. | Muitos turistas me pulam e vão à Capadócia.
    Casi todos creen que mi puesto es de Estambul. | Quase todos acham que o meu posto é de Istambul.
    Soy la capital de Turquía. | Sou a capital da Turquia.`),
  card('thailand', 'Bangkok', 'Bangkok', [], `
    Mi nombre oficial completo tiene más de 160 letras. | Meu nome oficial completo tem mais de 160 letras.
    La gente de mi país me llama Krung Thep, "ciudad de ángeles". | As pessoas do meu país me chamam de Krung Thep, "cidade dos anjos".
    Me llamaban la Venecia del Este. | Me chamavam de Veneza do Leste.
    Un Buda acostado mide 46 metros. | Um Buda deitado mede 46 metros.
    La calle Khao San es de los mochileros. | A rua Khao San é dos mochileiros.
    La comida de la calle tiene hasta estrella Michelin. | A comida de rua tem até estrela Michelin.
    El río Chao Phraya me cruza. | O rio Chao Phraya me atravessa.
    El Buda de Esmeralda está en el Gran Palacio. | O Buda de Esmeralda fica no Grande Palácio.
    La segunda película de ¿Qué pasó ayer? ocurre en mí. | O segundo filme de Se Beber, Não Case! se passa em mim.
    Soy la capital de Tailandia. | Sou a capital da Tailândia.`),
  card('uruguay', 'Montevideo', 'Montevidéu', [], `
    Dicen que un marinero vio un cerro y así nació mi nombre. | Dizem que um marinheiro viu um morro e assim nasceu o meu nome.
    La Cumparsita, el tango más famoso, nació aquí. | La Cumparsita, o tango mais famoso, nasceu aqui.
    El Palacio Salvo fue el edificio más alto de América del Sur. | O Palácio Salvo foi o prédio mais alto da América do Sul.
    Un barco alemán, el Graf Spee, se hundió frente a mí en 1939. | Um navio alemão, o Graf Spee, afundou na minha frente em 1939.
    El estadio Centenario recibió la primera final del Mundial. | O estádio Centenário recebeu a primeira final de Copa.
    El Mercado del Puerto huele a asado. | O Mercado do Porto cheira a churrasco.
    Peñarol y Nacional son mis grandes clubes. | Peñarol e Nacional são os meus grandes clubes.
    Mi Rambla sigue la costa más de veinte kilómetros. | Minha Rambla segue a orla por mais de vinte quilômetros.
    Buenos Aires está al otro lado del río. | Buenos Aires fica do outro lado do rio.
    Soy la capital del Uruguay. | Sou a capital do Uruguai.`),
  card('austria', 'Viena', 'Viena', [], `
    La Unesco protege mis cafés. | A Unesco protege os meus cafés.
    El croissant, dicen, nació aquí después de vencer a los turcos. | O croissant, dizem, nasceu aqui depois da vitória sobre os turcos.
    Dos hoteles pelearon en un juicio por una torta de chocolate. | Dois hotéis brigaram na justiça por uma torta de chocolate.
    El beso, de Klimt, está en mí. | O Beijo, de Klimt, está em mim.
    Mi noria gigante es de 1897. | Minha roda-gigante é de 1897.
    Beethoven se mudó de casa aquí decenas de veces. | Beethoven mudou de casa aqui dezenas de vezes.
    Los caballos blancos bailan en una escuela española. | Os cavalos brancos dançam numa escola espanhola.
    Los niños cantores son famosos. | Os meninos cantores são famosos.
    El palacio de Schönbrunn era de los Habsburgo. | O palácio de Schönbrunn era dos Habsburgo.
    Soy la capital de Austria. | Sou a capital da Áustria.`),
])
