import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Países 3 (shop deck, ☕ Especiais).
// The slug gives the flag (en/whoami/flags.ts). Each line: the clue | its Portuguese translation.

export const COUNTRIES_3 = cards('countries-3', [
  card('iran', 'Irán', 'Irã', [], `
    La frase "jaque mate" viene de mi idioma. | A frase "xeque-mate" vem do meu idioma.
    El poeta Omar Jayam escribía sobre el vino en mis jardines. | O poeta Omar Khayyam escrevia sobre o vinho nos meus jardins.
    Uno de los desiertos más calientes del mundo, el Lut, es mío. | Um dos desertos mais quentes do mundo, o Lut, é meu.
    En los cómics de Persépolis, una niña crece en mí. | Nos quadrinhos de Persépolis, uma menina cresce em mim.
    Ciro el Grande fundó mi imperio. | Ciro, o Grande, fundou o meu império.
    En 1979, el sah se fue y llegó Jomeini. | Em 1979, o xá foi embora e chegou Khomeini.
    El azafrán más caro sale de mis campos. | O açafrão mais caro sai dos meus campos.
    Las mujeres protestaron en 2022 por el velo. | As mulheres protestaram em 2022 por causa do véu.
    Antes, el mundo me llamaba Persia. | Antes, o mundo me chamava de Pérsia.
    Mi capital es Teherán. | Minha capital é Teerã.`),
  card('iraq', 'Irak', 'Iraque', ['Iraq'], `
    El código de Hammurabi, "ojo por ojo", se escribió aquí. | O código de Hamurábi, "olho por olho", foi escrito aqui.
    Abraham salió de Ur, una de mis ciudades antiguas. | Abraão saiu de Ur, uma das minhas cidades antigas.
    Una torre de la Biblia, con muchas lenguas, estaba aquí. | Uma torre da Bíblia, com muitas línguas, ficava aqui.
    Simbad el Marino salía del puerto de Basora. | Simbá, o Marujo, saía do porto de Basra.
    Los jardines colgantes eran una maravilla mía. | Os jardins suspensos eram uma maravilha minha.
    Mi escritura más antigua tenía forma de cuñas. | A minha escrita mais antiga tinha forma de cunhas.
    Invadí Kuwait en 1990. | Invadi o Kuwait em 1990.
    Buscaron armas en mí y no las encontraron. | Procuraram armas em mim e não encontraram.
    Tengo dos ríos: el Tigris y el Éufrates. | Tenho dois rios: o Tigre e o Eufrates.
    Mi capital es Bagdad. | Minha capital é Bagdá.`),
  card('pakistan', 'Pakistán', 'Paquistão', [], `
    Muchos balones de fútbol del mundo se cosen en Sialkot. | Muitas bolas de futebol do mundo são costuradas em Sialkot.
    Una gran ciudad de hace 4.500 años, Mohenjo-Daro, está aquí. | Uma grande cidade de 4.500 anos atrás, Mohenjo-Daro, fica aqui.
    Benazir Bhutto fue la primera mujer que gobernó un país musulmán moderno. | Benazir Bhutto foi a primeira mulher a governar um país muçulmano moderno.
    Mis camiones están pintados como obras de arte. | Meus caminhões são pintados como obras de arte.
    Bin Laden se escondía en Abbottabad. | Bin Laden se escondia em Abbottabad.
    Bangladés era mi parte del este. | Bangladesh era a minha parte do leste.
    Tengo armas nucleares y un vecino que también las tiene. | Tenho armas nucleares e um vizinho que também tem.
    Discuto por Cachemira. | Disputo a Caxemira.
    Una niña herida por querer estudiar ganó el Nobel. | Uma menina ferida por querer estudar ganhou o Nobel.
    Mi capital es Islamabad. | Minha capital é Islamabad.`),
  card('afghanistan', 'Afganistán', 'Afeganistão', [], `
    Una piedra azul, el lapislázuli, sale de mis minas desde siempre. | Uma pedra azul, o lápis-lazúli, sai das minhas minas desde sempre.
    En mi deporte nacional, los jinetes pelean por una cabra. | No meu esporte nacional, os cavaleiros disputam uma cabra.
    Volar cometas estuvo prohibido. | Soltar pipa foi proibido.
    La chica de ojos verdes de National Geographic era de aquí. | A garota de olhos verdes da National Geographic era daqui.
    El paso de Khyber me une con mi vecino del este. | O passo Khyber me liga ao meu vizinho do leste.
    El galgo de pelo largo y elegante lleva mi nombre. | O galgo de pelo longo e elegante leva o meu nome.
    Rambo peleó aquí en su tercera película. | Rambo lutou aqui no seu terceiro filme.
    El burka cubre a muchas mujeres. | A burca cobre muitas mulheres.
    Los talibanes me gobiernan. | O Talibã me governa.
    Mi capital es Kabul. | Minha capital é Cabul.`),
  card('nepal', 'Nepal', 'Nepal', [], `
    Mi hora tiene 45 minutos raros de diferencia. | A minha hora tem uns 45 minutos estranhos de diferença.
    Una niña vive como diosa hasta que crece. | Uma menina vive como deusa até crescer.
    Mi calendario va unos 57 años por delante del tuyo. | Meu calendário está uns 57 anos à frente do seu.
    Dejé de ser un reino en 2008. | Deixei de ser um reino em 2008.
    En una de mis fiestas se les ponen flores a los perros. | Numa das minhas festas, colocam flores nos cachorros.
    El yeti deja huellas en mi nieve, dicen. | O yeti deixa pegadas na minha neve, dizem.
    Mi bandera es la única que no es cuadrada ni rectangular. | Minha bandeira é a única que não é quadrada nem retangular.
    Tenzing Norgay era sherpa. | Tenzing Norgay era sherpa.
    La montaña más alta del mundo está en mi frontera. | A montanha mais alta do mundo fica na minha fronteira.
    Mi capital es Katmandú. | Minha capital é Katmandu.`),
  card('mongolia', 'Mongolia', 'Mongólia', [], `
    La leche fermentada de yegua es mi bebida. | O leite fermentado de égua é a minha bebida.
    Hay más caballos que personas. | Há mais cavalos do que pessoas.
    El festival Naadam tiene lucha, arco y carreras. | O festival Naadam tem luta, arco e corridas.
    El último caballo salvaje, el takhi, volvió a mis campos. | O último cavalo selvagem, o takhi, voltou aos meus campos.
    Una estatua a caballo mide cuarenta metros. | Uma estátua a cavalo mede quarenta metros.
    La gente se muda varias veces al año con su casa. | As pessoas se mudam várias vezes por ano com a casa.
    Kublai Kan, el amigo de Marco Polo, venía de mi pueblo. | Kublai Khan, o amigo de Marco Polo, vinha do meu povo.
    Los inviernos llegan a cuarenta grados bajo cero. | Os invernos chegam a quarenta graus abaixo de zero.
    El desierto de Gobi está al sur. | O deserto de Gobi fica ao sul.
    Gengis Kan es mi héroe. | Gengis Khan é o meu herói.`),
  card('north-korea', 'Corea del Norte', 'Coreia do Norte', [], `
    Cuento los años desde el nacimiento de mi fundador. | Conto os anos a partir do nascimento do meu fundador.
    Un hotel enorme en forma de pirámide sigue vacío. | Um hotel enorme em forma de pirâmide continua vazio.
    En el Mundial de 1966, eliminé a Italia. | Na Copa de 1966, eliminei a Itália.
    Mis desfiles militares son perfectos y enormes. | Meus desfiles militares são perfeitos e enormes.
    Los turistas no pueden caminar solos. | Os turistas não podem andar sozinhos.
    Hay muy pocos canales, y todos dicen lo mismo. | Há pouquíssimos canais, e todos dizem o mesmo.
    El paralelo 38 es importante para mí. | O paralelo 38 é importante para mim.
    Tengo misiles y pocos amigos. | Tenho mísseis e poucos amigos.
    El abuelo, el padre y el hijo Kim me gobernaron. | O avô, o pai e o filho Kim me governaram.
    Mi capital es Pionyang. | Minha capital é Pyongyang.`),
  card('malaysia', 'Malasia', 'Malásia', [], `
    Sandokán, el pirata de las novelas, luchaba en mis costas. | Sandokan, o pirata dos romances, lutava no meu litoral.
    Un avión mío desapareció en 2014 y nadie lo encontró. | Um avião meu desapareceu em 2014 e ninguém o encontrou.
    Tengo rey, pero cambia cada cinco años. | Tenho rei, mas ele muda a cada cinco anos.
    Las cuevas de Batu tienen una escalera de colores. | As cavernas de Batu têm uma escada colorida.
    Michelle Yeoh, ganadora del Óscar, nació aquí. | Michelle Yeoh, ganhadora do Oscar, nasceu aqui.
    El té crece en las Tierras Altas de Cameron. | O chá cresce nas Terras Altas de Cameron.
    El laksa es una sopa picante con coco. | O laksa é uma sopa picante com coco.
    Comparto la isla de Borneo con dos países. | Divido a ilha de Bornéu com dois países.
    Dos torres gemelas y un puente son mi símbolo. | Duas torres gêmeas e uma ponte são o meu símbolo.
    Mi capital es Kuala Lumpur. | Minha capital é Kuala Lumpur.`),
  card('cambodia', 'Camboya', 'Camboja', [], `
    Un tren de bambú lleva turistas por el campo. | Um trem de bambu leva turistas pelo campo.
    Las arañas fritas son un bocado típico. | As aranhas fritas são um petisco típico.
    La pimienta de Kampot es famosa entre los chefs. | A pimenta de Kampot é famosa entre os chefs.
    Un río mío cambia de dirección cada año. | Um rio meu muda de direção todo ano.
    Las bailarinas apsara mueven los dedos hacia atrás. | As dançarinas apsara dobram os dedos para trás.
    Pol Pot vació mis ciudades. | Pol Pot esvaziou as minhas cidades.
    Todavía hay minas escondidas de la guerra. | Ainda há minas escondidas da guerra.
    Las raíces de los árboles abrazan mis templos. | As raízes das árvores abraçam os meus templos.
    Siem Reap es la puerta de Angkor. | Siem Reap é a porta de Angkor.
    Mi capital es Nom Pen. | Minha capital é Phnom Penh.`),
  card('sri-lanka', 'Sri Lanka', 'Sri Lanka', [], `
    La canela más fina del mundo viene de aquí. | A canela mais fina do mundo vem daqui.
    Unos pescadores esperan sentados en un palo dentro del mar. | Uns pescadores esperam sentados numa vara dentro do mar.
    Hay un hospital para elefantes huérfanos. | Há um abrigo para elefantes órfãos.
    Dicen que un diente de Buda está en Kandy. | Dizem que um dente de Buda está em Kandy.
    Los portugueses, los holandeses y los ingleses me gobernaron. | Os portugueses, os holandeses e os ingleses me governaram.
    Los tigres tamiles no eran animales. | Os tigres tâmeis não eram animais.
    El tren azul cruza las montañas verdes. | O trem azul atravessa as montanhas verdes.
    Mi antiguo nombre, Ceilán, está en las cajas de té. | Meu antigo nome, Ceilão, está nas caixas de chá.
    Parezco una lágrima en el océano Índico. | Pareço uma lágrima no oceano Índico.
    Soy la isla al sur de la India. | Sou a ilha ao sul da Índia.`),
  card('ethiopia', 'Etiopía', 'Etiópia', [], `
    Mi año tiene trece meses. | Meu ano tem treze meses.
    El esqueleto de Lucy, de tres millones de años, salió de mi suelo. | O esqueleto de Lucy, de três milhões de anos, saiu do meu solo.
    Mis iglesias de Lalibela están cortadas en la roca. | Minhas igrejas de Lalibela são cortadas na rocha.
    Como con las manos, sobre un pan grande y blando llamado injera. | Como com as mãos, sobre um pão grande e macio chamado injera.
    Casi ninguna potencia europea me pudo colonizar. | Quase nenhuma potência europeia conseguiu me colonizar.
    Abebe Bikila ganó un maratón olímpico descalzo. | Abebe Bikila ganhou uma maratona olímpica descalço.
    La reina de Saba era de aquí, según la leyenda. | A rainha de Sabá era daqui, segundo a lenda.
    Haile Selassie fue mi último emperador. | Haile Selassie foi o meu último imperador.
    El café nació en mis montañas. | O café nasceu nas minhas montanhas.
    Mi capital es Adís Abeba. | Minha capital é Adis Abeba.`),
  card('ghana', 'Ghana', 'Gana', [], `
    Los ataúdes aquí pueden tener forma de pez o de avión. | Os caixões aqui podem ter forma de peixe ou de avião.
    Unos hombres bailan con el ataúd al hombro: son un meme mundial. | Uns homens dançam com o caixão no ombro: são um meme mundial.
    Kofi Annan, de la ONU, nació aquí. | Kofi Annan, da ONU, nasceu aqui.
    La tela kente tiene muchos colores. | O tecido kente tem muitas cores.
    Tengo uno de los lagos artificiales más grandes del mundo. | Tenho um dos maiores lagos artificiais do mundo.
    Los nombres dicen el día en que naciste. | Os nomes dizem o dia em que você nasceu.
    El castillo de Elmina guardaba esclavos. | O castelo de Elmina guardava escravos.
    Una mano de Luis Suárez me dejó fuera en 2010. | Uma mão de Luis Suárez me eliminou em 2010.
    Antes me llamaba Costa de Oro. | Antes me chamava Costa do Ouro.
    Mi capital es Acra. | Minha capital é Acra.`),
  card('senegal', 'Senegal', 'Senegal', [], `
    Tengo un lago de color rosa. | Tenho um lago cor-de-rosa.
    Dentro de mí hay casi otro país: Gambia. | Dentro de mim há quase outro país: a Gâmbia.
    Un poeta, Senghor, fue mi primer presidente. | Um poeta, Senghor, foi o meu primeiro presidente.
    La lucha con amuletos llena los estadios. | A luta com amuletos enche os estádios.
    Youssou N'Dour canta con voz de oro. | Youssou N'Dour canta com voz de ouro.
    El cantante Akon creció aquí. | O cantor Akon cresceu aqui.
    La palabra "teranga" es mi hospitalidad. | A palavra "teranga" é a minha hospitalidade.
    La isla de Gorea recuerda a los esclavos. | A ilha de Gorée lembra os escravos.
    Sadio Mané es mi futbolista estrella. | Sadio Mané é o meu jogador estrela.
    Mi capital es Dakar. | Minha capital é Dacar.`),
  card('tanzania', 'Tanzania', 'Tanzânia', [], `
    Mi nombre une dos: Tanganica y una isla. | Meu nome junta dois: Tanganica e uma ilha.
    Freddie Mercury nació en una de mis islas. | Freddie Mercury nasceu numa das minhas ilhas.
    Jane Goodall estudió aquí a los chimpancés. | Jane Goodall estudou aqui os chimpanzés.
    El cráter del Ngorongoro está lleno de animales. | A cratera do Ngorongoro é cheia de animais.
    En algunas zonas, los leones suben a los árboles. | Em algumas áreas, os leões sobem nas árvores.
    Una piedra azul y violeta solo existe aquí. | Uma pedra azul e violeta só existe aqui.
    El clavo de olor perfuma Zanzíbar. | O cravo-da-índia perfuma Zanzibar.
    Los ñus cruzan mi Serengueti. | Os gnus atravessam o meu Serengeti.
    El Kilimanjaro está en mí. | O Kilimanjaro fica em mim.
    Mi capital es Dodoma, no Dar es Salam. | Minha capital é Dodoma, não Dar es Salaam.`),
  card('madagascar', 'Madagascar', 'Madagascar', [], `
    Mis primeros habitantes vinieron de Asia, no de África. | Meus primeiros habitantes vieram da Ásia, não da África.
    La gente saca a sus muertos y baila con ellos. | As pessoas tiram os seus mortos e dançam com eles.
    Más de la mitad de los camaleones del mundo son míos. | Mais da metade dos camaleões do mundo são meus.
    Los piratas tenían una isla refugio aquí. | Os piratas tinham uma ilha-refúgio aqui.
    Mi capital tiene un nombre larguísimo: Antananarivo. | Minha capital tem um nome compridíssimo: Antananarivo.
    La vainilla es mi tesoro. | A baunilha é o meu tesouro.
    Una avenida de baobabs es mi postal. | Uma avenida de baobás é o meu cartão-postal.
    Unos pingüinos y un león llegan a mí en una película. | Uns pinguins e um leão chegam a mim num filme.
    Los lémures solo viven aquí. | Os lêmures só vivem aqui.
    Soy la isla más grande de África. | Sou a maior ilha da África.`),
  card('angola', 'Angola', 'Angola', [], `
    El semba, abuelo de la samba, se baila aquí. | O semba, avô do samba, é dançado aqui.
    La reina Nzinga luchó contra los europeos. | A rainha Nzinga lutou contra os europeus.
    La kizomba nació en mis fiestas. | A kizomba nasceu nas minhas festas.
    Una provincia mía, Cabinda, está separada del resto. | Uma província minha, Cabinda, fica separada do resto.
    Soldados cubanos pelearon en mi guerra. | Soldados cubanos lutaram na minha guerra.
    Una planta del desierto vive aquí más de mil años. | Uma planta do deserto vive aqui mais de mil anos.
    El antílope negro gigante está en mis billetes y aviones. | A palanca-negra-gigante está nas minhas notas e nos meus aviões.
    Tengo petróleo y diamantes. | Tenho petróleo e diamantes.
    Una forma de la capoeira brasileña lleva mi nombre. | Uma forma da capoeira brasileira leva o meu nome.
    Hablo portugués, y mi capital es Luanda. | Falo português, e minha capital é Luanda.`),
  card('mozambique', 'Mozambique', 'Moçambique', [], `
    Mi bandera tiene un fusil. | Minha bandeira tem um fuzil.
    Entré en la Commonwealth sin haber sido colonia inglesa. | Entrei na Commonwealth sem ter sido colônia inglesa.
    Bob Dylan me dedicó una canción. | Bob Dylan me dedicou uma música.
    El parque de Gorongosa volvió a tener vida después de la guerra. | O parque da Gorongosa voltou a ter vida depois da guerra.
    Eusébio, la Pantera Negra, nació aquí. | Eusébio, o Pantera Negra, nasceu aqui.
    Una isla mía le dio el nombre al país. | Uma ilha minha deu o nome ao país.
    Los camarones a la parrilla son famosos. | Os camarões grelhados são famosos.
    Mia Couto escribe en mi portugués. | Mia Couto escreve no meu português.
    Un canal del mar me separa de Madagascar. | Um canal do mar me separa de Madagascar.
    Mi capital es Maputo. | Minha capital é Maputo.`),
  card('cape-verde', 'Cabo Verde', 'Cabo Verde', [], `
    Nadie vivía aquí antes del siglo XV. | Ninguém morava aqui antes do século XV.
    Darwin paró en mí antes de llegar a Brasil. | Darwin parou em mim antes de chegar ao Brasil.
    Hay más gente mía fuera que dentro. | Há mais gente minha fora do que dentro.
    La palabra "sodade" es mi nostalgia. | A palavra "sodade" é a minha saudade.
    El volcán Fogo tiene viñas en su cráter. | O vulcão Fogo tem vinhas na sua cratera.
    La cachupa es mi plato de maíz y frijoles. | A cachupa é o meu prato de milho e feijão.
    Cesária Évora cantaba descalza. | Cesária Évora cantava descalça.
    Mi primer Mundial de fútbol fue en 2026. | Minha primeira Copa do Mundo foi em 2026.
    Soy diez islas en el Atlántico, frente a Senegal. | Sou dez ilhas no Atlântico, em frente ao Senegal.
    Mi nombre es un color y una punta de tierra. | Meu nome é uma cor e uma ponta de terra.`),
  card('algeria', 'Argelia', 'Argélia', [], `
    Miguel de Cervantes fue esclavo aquí cinco años. | Miguel de Cervantes foi escravo aqui cinco anos.
    San Agustín vivió en mis tierras. | Santo Agostinho viveu nas minhas terras.
    Albert Camus nació aquí. | Albert Camus nasceu aqui.
    Pinturas de jirafas adornan rocas del desierto. | Pinturas de girafas enfeitam rochas do deserto.
    Los padres de Zidane vienen de mí. | Os pais de Zidane vêm de mim.
    El raï es mi música, con Cheb Khaled. | O raï é a minha música, com Cheb Khaled.
    La novela El extranjero pasa en mis playas. | O romance O Estrangeiro se passa nas minhas praias.
    Luché ocho años contra Francia. | Lutei oito anos contra a França.
    Soy el país más grande de África. | Sou o maior país da África.
    Mi capital se llama casi como yo: Argel. | Minha capital se chama quase como eu: Argel.`),
  card('tunisia', 'Túnez', 'Tunísia', [], `
    Aníbal salió de aquí con sus elefantes. | Aníbal saiu daqui com seus elefantes.
    La casa de Luke Skywalker sigue en mi desierto. | A casa de Luke Skywalker continua no meu deserto.
    La revolución del jazmín empezó la primavera árabe. | A revolução de jasmim começou a primavera árabe.
    Tengo un coliseo romano en El Djem. | Tenho um coliseu romano em El Djem.
    Un pueblo blanco y azul mira el mar: Sidi Bou Said. | Um povoado branco e azul olha para o mar: Sidi Bou Said.
    La harissa es mi salsa picante. | A harissa é o meu molho picante.
    Claudia Cardinale nació aquí. | Claudia Cardinale nasceu aqui.
    Cartago fue la gran rival de Roma. | Cartago foi a grande rival de Roma.
    Estoy entre Argelia y Libia. | Fico entre a Argélia e a Líbia.
    En español, mi capital y yo nos llamamos igual. | Em espanhol, a minha capital e eu temos o mesmo nome.`),
  card('jordan', 'Jordania', 'Jordânia', [], `
    La reina Rania es muy conocida. | A rainha Rania é muito conhecida.
    Lawrence de Arabia pasó por mi desierto rojo. | Lawrence da Arábia passou pelo meu deserto vermelho.
    La película Misión rescate usó mi paisaje como Marte. | O filme Perdido em Marte usou a minha paisagem como Marte.
    Moisés vio la Tierra Prometida desde el monte Nebo. | Moisés viu a Terra Prometida do monte Nebo.
    El mansaf, cordero con yogur, es mi plato. | O mansaf, cordeiro com iogurte, é o meu prato.
    Tengo solo un pedacito de costa, en Áqaba. | Tenho só um pedacinho de litoral, em Aqaba.
    Indiana Jones buscó aquí el Grial. | Indiana Jones procurou aqui o Graal.
    Petra es una ciudad rosa cortada en la piedra. | Petra é uma cidade rosa cortada na pedra.
    El río del bautismo de Jesús me da nombre. | O rio do batismo de Jesus me dá o nome.
    Mi capital es Amán. | Minha capital é Amã.`),
  card('lebanon', 'Líbano', 'Líbano', ['El Líbano'], `
    Los fenicios inventaron aquí un alfabeto. | Os fenícios inventaram aqui um alfabeto.
    El escritor de El profeta, Gibran, era de aquí. | O escritor de O Profeta, Gibran, era daqui.
    El presidente siempre es cristiano, y el primer ministro, musulmán. | O presidente é sempre cristão, e o primeiro-ministro, muçulmano.
    Los abuelos de Shakira y de Salma Hayek salieron de mí. | Os avós de Shakira e de Salma Hayek saíram de mim.
    La cantante Fairuz es mi voz. | A cantora Fairuz é a minha voz.
    Hay más descendientes míos en Brasil que aquí, dicen. | Há mais descendentes meus no Brasil do que aqui, dizem.
    El tabulé y el quibbe son míos. | O tabule e o quibe são meus.
    Una explosión destruyó el puerto en 2020. | Uma explosão destruiu o porto em 2020.
    El cedro está en mi bandera. | O cedro está na minha bandeira.
    Mi capital es Beirut. | Minha capital é Beirute.`),
  card('qatar', 'Catar', 'Catar', ['Qatar'], `
    Robots montan a los camellos en las carreras. | Robôs montam os camelos nas corridas.
    La cadena Al Jazeera transmite desde aquí. | A rede Al Jazeera transmite daqui.
    Mi museo de arte islámico está sobre el agua. | Meu museu de arte islâmica fica sobre a água.
    Casi nueve de cada diez habitantes son extranjeros. | Quase nove em cada dez habitantes são estrangeiros.
    El gas me hizo muy rico. | O gás me deixou muito rico.
    Soy dueño de un club de París. | Sou dono de um clube de Paris.
    Soy una península pequeña del golfo Pérsico. | Sou uma península pequena do golfo Pérsico.
    Mis estadios tenían aire acondicionado. | Meus estádios tinham ar-condicionado.
    Messi levantó aquí la copa en 2022. | Messi levantou aqui a taça em 2022.
    Mi capital es Doha. | Minha capital é Doha.`),
  card('croatia', 'Croacia', 'Croácia', [], `
    La corbata nació con mis soldados. | A gravata nasceu com os meus soldados.
    Unos perros blancos con manchas llevan el nombre de una región mía. | Uns cachorros brancos com manchas levam o nome de uma região minha.
    Nikola Tesla nació en mi territorio. | Nikola Tesla nasceu no meu território.
    Tengo más de mil islas. | Tenho mais de mil ilhas.
    Un emperador romano se jubiló en Split. | Um imperador romano se aposentou em Split.
    Los lagos de Plitvice bajan en cascadas. | Os lagos de Plitvice descem em cascatas.
    Modrić juega para mí. | Modrić joga por mim.
    Eliminé a Brasil en penales en 2022. | Eliminei o Brasil nos pênaltis em 2022.
    La muralla de Dubrovnik sale en Juego de tronos. | A muralha de Dubrovnik aparece em Game of Thrones.
    Mi capital es Zagreb. | Minha capital é Zagreb.`),
  card('romania', 'Rumania', 'Romênia', ['Rumanía'], `
    Mi idioma es primo del español, pero muchos de mis vecinos hablan lenguas eslavas. | Meu idioma é primo do espanhol, mas muitos dos meus vizinhos falam línguas eslavas.
    Nadia Comaneci sacó el primer diez perfecto en gimnasia. | Nadia Comaneci tirou o primeiro dez perfeito na ginástica.
    Un cementerio alegre tiene cruces con chistes. | Um cemitério alegre tem cruzes com piadas.
    El edificio del Parlamento es uno de los más pesados del mundo. | O prédio do Parlamento é um dos mais pesados do mundo.
    Brancusi hacía esculturas simples y brillantes. | Brancusi fazia esculturas simples e brilhantes.
    Ceaușescu me gobernó con mano dura. | Ceaușescu me governou com mão de ferro.
    El Danubio termina en mí. | O Danúbio termina em mim.
    Muchos de los míos viven en España. | Muitos dos meus vivem na Espanha.
    El castillo de Drácula está en Transilvania. | O castelo do Drácula fica na Transilvânia.
    Mi capital es Bucarest. | Minha capital é Bucareste.`),
  card('bulgaria', 'Bulgaria', 'Bulgária', [], `
    Mover la cabeza de arriba abajo aquí quiere decir "no". | Mexer a cabeça de cima para baixo aqui quer dizer "não".
    La bacteria del yogur lleva mi nombre. | A bactéria do iogurte leva o meu nome.
    El 1 de marzo, la gente se regala pulseras rojas y blancas. | Em 1º de março, as pessoas se dão pulseiras vermelhas e brancas.
    El oro trabajado más antiguo del mundo apareció en Varna. | O ouro trabalhado mais antigo do mundo apareceu em Varna.
    Stoichkov hacía goles en el Barça. | Stoichkov fazia gols no Barça.
    El padre de Dilma Rousseff nació aquí. | O pai de Dilma Rousseff nasceu aqui.
    El Valle de las Rosas hace perfume. | O Vale das Rosas faz perfume.
    El alfabeto cirílico nació en mis tierras. | O alfabeto cirílico nasceu nas minhas terras.
    Estoy al sur de Rumania y al norte de Grecia. | Fico ao sul da Romênia e ao norte da Grécia.
    Mi capital tiene nombre de mujer: Sofía. | Minha capital tem nome de mulher: Sófia.`),
  card('serbia', 'Serbia', 'Sérvia', [], `
    Más de quince emperadores romanos nacieron en mis tierras. | Mais de quinze imperadores romanos nasceram nas minhas terras.
    La palabra "vampiro" viene de mi idioma. | A palavra "vampiro" vem do meu idioma.
    La frambuesa es una de mis grandes exportaciones. | A framboesa é uma das minhas grandes exportações.
    El festival Exit suena en una fortaleza de Novi Sad. | O festival Exit toca numa fortaleza de Novi Sad.
    Las bandas de trompetas llenan Guča. | As bandas de trompetes enchem Guča.
    Un joven de mi pueblo disparó en Sarajevo en 1914. | Um jovem do meu povo atirou em Sarajevo em 1914.
    No reconozco a Kosovo como país. | Não reconheço Kosovo como país.
    Era el centro de Yugoslavia. | Eu era o centro da Iugoslávia.
    Novak Djokovic es mi campeón de tenis. | Novak Djokovic é o meu campeão de tênis.
    Mi capital es Belgrado. | Minha capital é Belgrado.`),
  card('luxembourg', 'Luxemburgo', 'Luxemburgo', [], `
    Tengo un gran duque, no un rey. | Tenho um grão-duque, não um rei.
    El transporte público es gratis para todos. | O transporte público é gratuito para todos.
    Cada día entran miles de trabajadores de tres países. | Todo dia entram milhares de trabalhadores de três países.
    Muchos portugueses viven aquí. | Muitos portugueses moram aqui.
    En Schengen, un pueblo mío, se firmó la Europa sin fronteras. | Em Schengen, uma cidadezinha minha, foi assinada a Europa sem fronteiras.
    Tengo tres idiomas: el propio, francés y alemán. | Tenho três idiomas: o próprio, francês e alemão.
    Mis bancos guardan mucho dinero de otros. | Meus bancos guardam muito dinheiro dos outros.
    Soy de los países más ricos por habitante. | Sou um dos países mais ricos por habitante.
    Estoy entre Bélgica, Francia y Alemania. | Fico entre a Bélgica, a França e a Alemanha.
    Mi capital y yo nos llamamos igual, y mi nombre empieza con "lux". | Minha capital e eu temos o mesmo nome, e ele começa com "lux".`),
  card('monaco', 'Mónaco', 'Mônaco', [], `
    Mi gente no puede jugar en mi propio casino. | A minha gente não pode jogar no meu próprio cassino.
    No cobro impuesto sobre el sueldo. | Não cobro imposto sobre o salário.
    Una actriz de Hollywood, Grace Kelly, fue mi princesa. | Uma atriz de Hollywood, Grace Kelly, foi a minha princesa.
    La familia Grimaldi manda desde hace siglos. | A família Grimaldi manda há séculos.
    Mi club de fútbol juega en la liga francesa. | Meu clube de futebol joga no campeonato francês.
    Jacques Cousteau dirigió mi museo del mar. | Jacques Cousteau dirigiu o meu museu do mar.
    Uno de cada tres vecinos es millonario. | Um em cada três moradores é milionário.
    Ayrton Senna ganó seis veces en mis calles. | Ayrton Senna venceu seis vezes nas minhas ruas.
    Montecarlo es mi barrio más famoso. | Monte Carlo é o meu bairro mais famoso.
    Soy el segundo país más pequeño del mundo. | Sou o segundo menor país do mundo.`),
  card('vatican-city', 'Ciudad del Vaticano', 'Cidade do Vaticano', ['El Vaticano', 'Vaticano', 'Santa Sede'], `
    Mi cajero automático habla latín. | Meu caixa eletrônico fala latim.
    Nadie nace con mi nacionalidad. | Ninguém nasce com a minha nacionalidade.
    Mis soldados son suizos y llevan rayas de colores. | Meus soldados são suíços e usam listras coloridas.
    Nací en 1929, con un acuerdo con Mussolini. | Nasci em 1929, num acordo com Mussolini.
    Mi bandera es amarilla y blanca, y cuadrada. | Minha bandeira é amarela e branca, e quadrada.
    Mi biblioteca guarda archivos secretos. | Minha biblioteca guarda arquivos secretos.
    Un humo blanco anuncia una gran noticia. | Uma fumaça branca anuncia uma grande notícia.
    Miguel Ángel pintó aquí un techo famoso. | Michelangelo pintou aqui um teto famoso.
    El papa vive en mí. | O papa mora em mim.
    Soy el país más pequeño del mundo, dentro de Roma. | Sou o menor país do mundo, dentro de Roma.`),
])
