import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Capitais 2 (shop deck, 🎁 Premium): the hard ones.
// The slug is the country's, so the flag comes from en/whoami/flags.ts. Each line: the clue | its
// Portuguese translation.

export const CAPITALS_2 = cards('capitals-2', [
  card('paraguay', 'Asunción', 'Assunção', [], `
    Me llaman "madre de ciudades", porque de mí salieron otras fundaciones. | Me chamam de "mãe de cidades", porque de mim saíram outras fundações.
    Nací un 15 de agosto, el día de una fiesta de la Virgen. | Nasci num 15 de agosto, dia de uma festa da Virgem.
    El Panteón de los Héroes guarda a mis mariscales. | O Panteão dos Heróis guarda os meus marechais.
    La Conmebol tiene su casa muy cerca de mí. | A Conmebol tem a sua sede bem perto de mim.
    Olimpia y Cerro Porteño son mis clubes. | Olimpia e Cerro Porteño são os meus clubes.
    Las tropas brasileñas me ocuparon en 1869. | As tropas brasileiras me ocuparam em 1869.
    El lapacho rosado me llena de flores en invierno. | O ipê-rosa me enche de flores no inverno.
    Aquí oyes guaraní en cada mercado. | Aqui você ouve guarani em cada mercado.
    Un río con el nombre de mi país pasa a mi lado. | Um rio com o nome do meu país passa ao meu lado.
    Soy la capital del Paraguay. | Sou a capital do Paraguai.`),
  card('ecuador', 'Quito', 'Quito', [], `
    Fui, con Cracovia, la primera ciudad Patrimonio de la Humanidad. | Fui, com Cracóvia, a primeira cidade Patrimônio da Humanidade.
    La iglesia de la Compañía está cubierta de oro. | A igreja da Companhia é coberta de ouro.
    Una virgen con alas, de aluminio, me mira desde un cerro. | Uma virgem com asas, de alumínio, me olha de um morro.
    El volcán Pichincha vive a mi lado. | O vulcão Pichincha vive ao meu lado.
    En un mismo día puedo tener cuatro estaciones. | Num mesmo dia posso ter quatro estações.
    Soy larga y muy estrecha entre montañas. | Sou comprida e muito estreita entre montanhas.
    Atahualpa nació por aquí, según muchos. | Atahualpa nasceu por aqui, segundo muitos.
    El monumento a la Mitad del Mundo está muy cerca. | O monumento à Metade do Mundo fica bem perto.
    Estoy a 2.850 metros, y falta el aire. | Fico a 2.850 metros, e falta o ar.
    Soy la capital de Ecuador. | Sou a capital do Equador.`),
  card('venezuela', 'Caracas', 'Caracas', [], `
    Los guacamayos vuelan entre mis edificios. | As araras voam entre os meus prédios.
    Mi universidad es una obra de arte protegida por la Unesco. | Minha universidade é uma obra de arte protegida pela Unesco.
    El teleférico sube al cerro Ávila. | O teleférico sobe o morro Ávila.
    La Torre de David era un rascacielos ocupado por familias. | A Torre de David era um arranha-céu ocupado por famílias.
    Gustavo Dudamel dirigió aquí orquestas de jóvenes. | Gustavo Dudamel regeu aqui orquestras de jovens.
    Llegas desde el aeropuerto de Maiquetía. | Você chega pelo aeroporto de Maiquetía.
    La gasolina era casi gratis en mis calles. | A gasolina era quase de graça nas minhas ruas.
    El metro era el orgullo de los años ochenta. | O metrô era o orgulho dos anos oitenta.
    La casa natal de Bolívar es un museo. | A casa natal de Bolívar é um museu.
    Soy la capital de Venezuela. | Sou a capital da Venezuela.`),
  card('sweden', 'Estocolmo', 'Estocolmo', [], `
    Un barco de guerra se hundió en 1628, a los pocos minutos de salir. | Um navio de guerra afundou em 1628, poucos minutos depois de sair.
    Estoy sobre catorce islas. | Fico sobre catorze ilhas.
    El primer museo al aire libre del mundo, Skansen, es mío. | O primeiro museu a céu aberto do mundo, Skansen, é meu.
    Una mujer con un tatuaje de dragón investiga en mí. | Uma mulher com uma tatuagem de dragão investiga em mim.
    Unos rehenes defendieron a sus ladrones en 1973. | Uns reféns defenderam os seus ladrões em 1973.
    Mi metro es una galería de arte. | Meu metrô é uma galeria de arte.
    ABBA tiene un museo aquí. | O ABBA tem um museu aqui.
    La calle más estrecha de Gamla Stan mide noventa centímetros. | A rua mais estreita de Gamla Stan mede noventa centímetros.
    El 10 de diciembre entrego el Nobel. | Em 10 de dezembro entrego o Nobel.
    Soy la capital de Suecia. | Sou a capital da Suécia.`),
  card('norway', 'Oslo', 'Oslo', [], `
    Durante siglos me llamé Cristianía. | Durante séculos me chamei Cristiânia.
    Un tigre de bronce saluda en mi estación. | Um tigre de bronze recebe quem chega na minha estação.
    Un parque mío tiene más de 200 estatuas de gente desnuda. | Um parque meu tem mais de 200 estátuas de gente nua.
    Caminas sobre el techo de mi ópera. | Você anda sobre o teto da minha ópera.
    Cada año le mando un árbol de Navidad a Londres. | Todo ano mando uma árvore de Natal para Londres.
    Hay una pista de saltos de esquí en Holmenkollen. | Há uma rampa de salto de esqui em Holmenkollen.
    La balsa Kon-Tiki está en un museo mío. | A balsa Kon-Tiki está num museu meu.
    El cuadro El grito fue robado aquí dos veces. | O quadro O Grito foi roubado aqui duas vezes.
    El Nobel de la Paz se entrega en mí. | O Nobel da Paz é entregue em mim.
    Soy la capital de Noruega. | Sou a capital da Noruega.`),
  card('denmark', 'Copenhague', 'Copenhague', [], `
    Un barrio mío, Christiania, tenía sus propias leyes. | Um bairro meu, Christiania, tinha as suas próprias leis.
    El restaurante Noma cocinaba hormigas. | O restaurante Noma cozinhava formigas.
    Hay una pista de esquí sobre una planta de basura. | Há uma pista de esqui em cima de uma usina de lixo.
    Un parque de diversiones de 1843, Tivoli, inspiró a Walt Disney. | Um parque de diversões de 1843, o Tivoli, inspirou Walt Disney.
    El físico Niels Bohr trabajaba aquí. | O físico Niels Bohr trabalhava aqui.
    Las casas de Nyhavn son de colores. | As casas de Nyhavn são coloridas.
    Los guardias del palacio llevan gorros altos de piel. | Os guardas do palácio usam gorros altos de pele.
    La gente va en bicicleta al trabajo, incluso con nieve. | As pessoas vão de bicicleta ao trabalho, até com neve.
    Una sirena pequeña está sentada en una roca. | Uma sereia pequena está sentada numa rocha.
    Soy la capital de Dinamarca. | Sou a capital da Dinamarca.`),
  card('finland', 'Helsinki', 'Helsinque', [], `
    Un rey sueco me fundó para competir con Tallin. | Um rei sueco me fundou para competir com Tallinn.
    Una iglesia está dentro de una roca. | Uma igreja fica dentro de uma rocha.
    Hay un sauna en una noria. | Há uma sauna numa roda-gigante.
    El monumento a Sibelius tiene cientos de tubos. | O monumento a Sibelius tem centenas de tubos.
    La fortaleza de Suomenlinna está en unas islas. | A fortaleza de Suomenlinna fica numas ilhas.
    Organicé los Juegos de 1952. | Sediei os Jogos de 1952.
    La biblioteca Oodi presta herramientas y máquinas de coser. | A biblioteca Oodi empresta ferramentas e máquinas de costura.
    Una catedral blanca y verde mira el puerto. | Uma catedral branca e verde olha para o porto.
    En diciembre tengo menos de seis horas de luz. | Em dezembro tenho menos de seis horas de luz.
    Soy la capital de Finlandia. | Sou a capital da Finlândia.`),
  card('iceland', 'Reikiavik', 'Reykjavík', ['Reykjavik'], `
    Mi nombre quiere decir "bahía del humo". | Meu nome quer dizer "baía da fumaça".
    Reagan y Gorbachov se vieron aquí en 1986. | Reagan e Gorbachev se encontraram aqui em 1986.
    Fischer le ganó a Spassky aquí en 1972. | Fischer ganhou de Spassky aqui em 1972.
    El agua caliente de mi ducha huele un poco a huevo. | A água quente do meu chuveiro cheira um pouco a ovo.
    Un puesto de perros calientes es más famoso que los restaurantes. | Uma barraca de cachorro-quente é mais famosa que os restaurantes.
    Un barco vikingo de acero mira el mar. | Um barco viking de aço olha para o mar.
    La iglesia Hallgrímskirkja parece un cohete de piedra. | A igreja Hallgrímskirkja parece um foguete de pedra.
    Dos tercios de mi país viven en mí o cerca. | Dois terços do meu país moram em mim ou perto.
    Soy la capital más al norte de Europa. | Sou a capital mais ao norte da Europa.
    Soy la capital de Islandia. | Sou a capital da Islândia.`),
  card('belgium', 'Bruselas', 'Bruxelas', [], `
    Unas pequeñas coles llevan mi nombre. | Umas pequenas couves levam o meu nome.
    René Magritte, el de la pipa, vivía aquí. | René Magritte, o do cachimbo, morava aqui.
    Un átomo gigante de 1958 es mi monumento. | Um átomo gigante de 1958 é o meu monumento.
    Los letreros están en dos idiomas. | As placas estão em dois idiomas.
    Víctor Horta llenó mis casas de art nouveau. | Victor Horta encheu as minhas casas de art nouveau.
    Los muros tienen dibujos de cómics. | Os muros têm desenhos de quadrinhos.
    La OTAN tiene su sede en mí. | A OTAN tem a sua sede em mim.
    Un niño de bronce hace pipí y tiene cientos de trajes. | Um menino de bronze faz xixi e tem centenas de roupas.
    La Unión Europea trabaja aquí. | A União Europeia trabalha aqui.
    Soy la capital de Bélgica. | Sou a capital da Bélgica.`),
  card('poland', 'Varsovia', 'Varsóvia', [], `
    Una sirena con espada es mi símbolo. | Uma sereia com espada é o meu símbolo.
    El corazón de Chopin está dentro de una columna. | O coração de Chopin está dentro de uma coluna.
    Mi casco antiguo parece viejo, pero es de los años cincuenta. | Meu centro histórico parece antigo, mas é dos anos cinquenta.
    Lo reconstruyeron mirando cuadros de un pintor italiano. | Ele foi reconstruído olhando quadros de um pintor italiano.
    Stalin me regaló un rascacielos. | Stálin me deu de presente um arranha-céu.
    El pianista de una película se escondía en mis ruinas. | O pianista de um filme se escondia nas minhas ruínas.
    Los judíos de mi gueto lucharon en 1943. | Os judeus do meu gueto lutaram em 1943.
    Un pacto militar comunista llevaba mi nombre. | Um pacto militar comunista levava o meu nome.
    El río Vístula me cruza. | O rio Vístula me atravessa.
    Soy la capital de Polonia. | Sou a capital da Polônia.`),
  card('czech-republic', 'Praga', 'Praga', [], `
    En portugués, mi nombre también es un insecto que destruye. | Em português, o meu nome também é um inseto que destrói.
    El Golem de barro protegía a mis judíos, según la leyenda. | O Golem de barro protegia os meus judeus, segundo a lenda.
    Dos edificios parecen bailar juntos. | Dois prédios parecem dançar juntos.
    Los alquimistas buscaban oro en un callejón. | Os alquimistas procuravam ouro numa ruela.
    En 1968, unos tanques terminaron mi primavera. | Em 1968, uns tanques acabaram com a minha primavera.
    Mozart estrenó aquí Don Giovanni. | Mozart estreou aqui Don Giovanni.
    Cada hora, los apóstoles salen de un reloj. | A cada hora, os apóstolos saem de um relógio.
    Un castillo enorme mira al río Moldava. | Um castelo enorme olha para o rio Moldava.
    El Puente de Carlos tiene treinta estatuas. | A Ponte Carlos tem trinta estátuas.
    Soy la capital de la República Checa. | Sou a capital da República Tcheca.`),
  card('hungary', 'Budapest', 'Budapeste', [], `
    Unos zapatos de hierro en la orilla recuerdan a los judíos. | Uns sapatos de ferro na margem lembram os judeus.
    El primer metro de la Europa continental fue el mío. | O primeiro metrô da Europa continental foi o meu.
    Los bares en ruinas son mi moda. | Os bares em ruínas são a minha moda.
    Mi puente más famoso tiene leones y cadenas. | Minha ponte mais famosa tem leões e correntes.
    Chico Buarque escribió una novela con mi nombre. | Chico Buarque escreveu um romance com o meu nome.
    Los baños Széchenyi son amarillos y humean en invierno. | Os banhos Széchenyi são amarelos e soltam vapor no inverno.
    El Bastión de los Pescadores parece de cuento. | O Bastião dos Pescadores parece de conto de fadas.
    Mi Parlamento junto al Danubio es enorme. | O meu Parlamento à beira do Danúbio é enorme.
    Nací de la unión de dos ciudades, una a cada lado del río. | Nasci da união de duas cidades, uma de cada lado do rio.
    Soy la capital de Hungría. | Sou a capital da Hungria.`),
  card('ukraine', 'Kiev', 'Kiev', ['Kyiv'], `
    Tres hermanos y una hermana me fundaron, según la leyenda. | Três irmãos e uma irmã me fundaram, segundo a lenda.
    Un pollo relleno de mantequilla lleva mi nombre. | Um frango recheado de manteiga leva o meu nome.
    Unos monjes momificados duermen en mis cuevas. | Uns monges mumificados descansam nas minhas cavernas.
    Rusia dice que su historia empezó en mí. | A Rússia diz que a sua história começou em mim.
    Una estatua de acero con espada mide más de cien metros con su base. | Uma estátua de aço com espada mede mais de cem metros com a base.
    La plaza Maidán cambió el gobierno en 2014. | A praça Maidan mudou o governo em 2014.
    Santa Sofía tiene cúpulas verdes y doradas. | Santa Sofia tem cúpulas verdes e douradas.
    El río Dniéper me divide. | O rio Dnieper me divide.
    Los rusos llegaron cerca de mí en 2022, pero no entraron. | Os russos chegaram perto de mim em 2022, mas não entraram.
    Soy la capital de Ucrania. | Sou a capital da Ucrânia.`),
  card('morocco', 'Rabat', 'Rabat', [], `
    Una torre quedó sin terminar en el siglo XII. | Uma torre ficou sem terminar no século XII.
    Mi vecina, Salé, era un nido de piratas. | Minha vizinha, Salé, era um ninho de piratas.
    La kasbah de los Udayas es azul y blanca. | A kasbah dos Udayas é azul e branca.
    Los moriscos expulsados de España vivieron aquí. | Os mouriscos expulsos da Espanha viveram aqui.
    Las cigüeñas hacen nidos en las ruinas de Chellah. | As cegonhas fazem ninhos nas ruínas de Chellah.
    Zaha Hadid dibujó mi nuevo teatro. | Zaha Hadid desenhou o meu novo teatro.
    Un tren rápido me une con Tánger. | Um trem rápido me liga a Tânger.
    El rey tiene aquí su palacio principal. | O rei tem aqui o seu palácio principal.
    Casi todos creen que mi puesto es de Casablanca o Marrakech. | Quase todos acham que o meu posto é de Casablanca ou Marrakech.
    Soy la capital de Marruecos. | Sou a capital de Marrocos.`),
  card('kenya', 'Nairobi', 'Nairóbi', [], `
    Mi nombre masái quiere decir "agua fría". | Meu nome massai quer dizer "água fria".
    Nací en 1899 como una estación de tren. | Nasci em 1899 como uma estação de trem.
    Las jirafas meten la cabeza por la ventana en un hotel mío. | As girafas enfiam a cabeça pela janela num hotel meu.
    Kibera es uno de los barrios pobres más grandes de África. | Kibera é uma das maiores favelas da África.
    Los elefantitos huérfanos toman leche con botella aquí. | Os elefantinhos órfãos tomam mamadeira aqui.
    La ONU tiene aquí su oficina del medio ambiente. | A ONU tem aqui o seu escritório do meio ambiente.
    La casa de la autora de África mía es un museo. | A casa da autora de A Fazenda Africana é um museu.
    Los matatus son minibuses con música y colores. | Os matatus são micro-ônibus com música e cores.
    Ves leones con rascacielos detrás. | Você vê leões com arranha-céus ao fundo.
    Soy la capital de Kenia. | Sou a capital do Quênia.`),
  card('nigeria', 'Abuya', 'Abuja', ['Abuja'], `
    Unos arquitectos de varios países me dibujaron en los años setenta. | Uns arquitetos de vários países me desenharam nos anos setenta.
    Me eligieron por estar en el centro, sin ser de ninguna etnia grande. | Fui escolhida por estar no centro, sem ser de nenhuma etnia grande.
    La roca Aso está detrás de la casa del presidente. | A rocha Aso fica atrás da casa do presidente.
    La roca Zuma parece tener una cara. | A rocha Zuma parece ter um rosto.
    Una mezquita con cúpula dorada está cerca de una iglesia. | Uma mesquita com cúpula dourada fica perto de uma igreja.
    Tomé el puesto en 1991. | Assumi o posto em 1991.
    Soy planeada, como Brasilia. | Sou planejada, como Brasília.
    Tengo avenidas anchas y muchas embajadas. | Tenho avenidas largas e muitas embaixadas.
    Reemplacé a la enorme Lagos. | Substituí a enorme Lagos.
    Soy la capital de Nigeria. | Sou a capital da Nigéria.`),
  card('saudi-arabia', 'Riad', 'Riad', ['Riyad'], `
    Mi nombre quiere decir "jardines", aunque vivo en el desierto. | Meu nome quer dizer "jardins", embora eu viva no deserto.
    Un rascacielos mío parece un abridor de botellas. | Um arranha-céu meu parece um abridor de garrafas.
    Un joven me conquistó en 1902 con pocos hombres. | Um jovem me conquistou em 1902 com poucos homens.
    El fuerte de Masmak es de barro. | O forte de Masmak é de barro.
    Voy a organizar la Expo 2030. | Vou sediar a Expo 2030.
    Mi primera línea de metro abrió en 2024. | Minha primeira linha de metrô abriu em 2024.
    En verano paso de 45 grados. | No verão passo dos 45 graus.
    Cristiano Ronaldo juega en un club mío, el Al-Nassr. | Cristiano Ronaldo joga num clube meu, o Al-Nassr.
    Aquí viven el rey y su príncipe heredero. | Aqui moram o rei e o príncipe herdeiro.
    Soy la capital de Arabia Saudita. | Sou a capital da Arábia Saudita.`),
  card('united-arab-emirates', 'Abu Dabi', 'Abu Dhabi', ['Abu Dhabi'], `
    Mi nombre quiere decir "padre de la gacela". | Meu nome quer dizer "pai da gazela".
    Un hotel mío tenía una máquina que daba oro. | Um hotel meu tinha uma máquina que dava ouro.
    El gato Garfield quería mandar a Nermal a mí. | O gato Garfield queria mandar o Nermal para mim.
    Una torre mía se inclina más que la de Pisa. | Uma torre minha se inclina mais que a de Pisa.
    Tengo un hospital solo para halcones. | Tenho um hospital só para falcões.
    La alfombra de mi gran mezquita es una de las más grandes del mundo. | O tapete da minha grande mesquita é um dos maiores do mundo.
    Un parque de Ferrari tiene una montaña rusa rapidísima. | Um parque da Ferrari tem uma montanha-russa rapidíssima.
    El Louvre abrió aquí en 2017. | O Louvre abriu aqui em 2017.
    Mi vecina Dubái es más famosa. | Minha vizinha Dubai é mais famosa.
    Soy la capital de los Emiratos Árabes Unidos. | Sou a capital dos Emirados Árabes Unidos.`),
  card('vietnam', 'Hanói', 'Hanói', ['Hanoi'], `
    Mi nombre quiere decir "dentro del río". | Meu nome quer dizer "dentro do rio".
    Una tortuga de un lago guardó una espada mágica. | Uma tartaruga de um lago guardou uma espada mágica.
    El tren pasa a centímetros de las casas. | O trem passa a centímetros das casas.
    Obama comió aquí fideos por seis dólares con Anthony Bourdain. | Obama comeu aqui macarrão por seis dólares com Anthony Bourdain.
    Las marionetas bailan sobre el agua. | As marionetes dançam sobre a água.
    El Templo de la Literatura fue la primera universidad. | O Templo da Literatura foi a primeira universidade.
    John McCain estuvo preso aquí. | John McCain ficou preso aqui.
    El café con huevo es mi invento. | O café com ovo é invenção minha.
    Ho Chi Minh descansa en un mausoleo. | Ho Chi Minh descansa num mausoléu.
    Soy la capital de Vietnam. | Sou a capital do Vietnã.`),
  card('indonesia', 'Yakarta', 'Jacarta', ['Jakarta'], `
    Los holandeses me llamaban Batavia. | Os holandeses me chamavam de Batávia.
    Me hundo más rápido que casi cualquier ciudad grande. | Afundo mais rápido que quase qualquer cidade grande.
    Mi gobierno construye otra ciudad, Nusantara, para reemplazarme. | Meu governo constrói outra cidade, Nusantara, para me substituir.
    Obama vivió aquí de niño. | Obama morou aqui quando criança.
    El monumento nacional tiene una llama de oro. | O monumento nacional tem uma chama de ouro.
    La mezquita Istiqlal es la más grande de la región. | A mesquita Istiqlal é a maior da região.
    Mi tráfico es una pesadilla. | Meu trânsito é um pesadelo.
    Mis motos taxi son verdes y se piden por aplicación. | Meus mototáxis são verdes e se pedem por aplicativo.
    Estoy en la isla de Java. | Fico na ilha de Java.
    Soy la capital de Indonesia. | Sou a capital da Indonésia.`),
  card('philippines', 'Manila', 'Manila', [], `
    Un sobre amarillo de papel fuerte lleva mi nombre en inglés. | Um envelope amarelo de papel forte leva o meu nome em inglês.
    Un mantón bordado famoso en Sevilla también lleva mi nombre. | Um xale bordado famoso em Sevilha também leva o meu nome.
    Un galeón me unía cada año con Acapulco. | Um galeão me ligava todo ano a Acapulco.
    Alí y Frazier pelearon aquí en 1975. | Ali e Frazier lutaram aqui em 1975.
    Intramuros es mi parte antigua, con muralla española. | Intramuros é a minha parte antiga, com muralha espanhola.
    José Rizal, el héroe, murió aquí. | José Rizal, o herói, morreu aqui.
    Mi barrio chino, Binondo, es de los más viejos del mundo. | Meu bairro chinês, Binondo, é um dos mais antigos do mundo.
    Millones de personas siguen al Nazareno Negro en enero. | Milhões de pessoas seguem o Nazareno Negro em janeiro.
    Soy una de las ciudades con más gente por kilómetro cuadrado. | Sou uma das cidades com mais gente por quilômetro quadrado.
    Soy la capital de Filipinas. | Sou a capital das Filipinas.`),
  card('new-zealand', 'Wellington', 'Wellington', [], `
    Llevo el nombre del general que venció a Napoleón. | Levo o nome do general que venceu Napoleão.
    El viento aquí es más fuerte que en casi cualquier ciudad. | O vento aqui é mais forte do que em quase qualquer cidade.
    Un calamar colosal está en mi museo Te Papa. | Uma lula-colossal está no meu museu Te Papa.
    Un tranvía rojo sube la colina por cable. | Um bondinho vermelho sobe a colina por cabo.
    Mi Parlamento parece una colmena. | Meu Parlamento parece uma colmeia.
    Los monstruos de Weta se crean en mis talleres. | Os monstros da Weta são criados nas minhas oficinas.
    Peter Jackson tiene aquí sus estudios. | Peter Jackson tem aqui os seus estúdios.
    Un ferry cruza el estrecho de Cook desde mí. | Uma balsa atravessa o estreito de Cook a partir de mim.
    Auckland es más grande que yo. | Auckland é maior do que eu.
    Soy la capital de Nueva Zelanda. | Sou a capital da Nova Zelândia.`),
  card('iran', 'Teherán', 'Teerã', [], `
    Roosevelt, Churchill y Stalin se reunieron aquí en 1943. | Roosevelt, Churchill e Stálin se reuniram aqui em 1943.
    Unas joyas reales llenan la bóveda de un banco. | Umas joias reais enchem o cofre de um banco.
    La torre Azadi parece una Y al revés. | A torre Azadi parece um Y de cabeça para baixo.
    Se puede esquiar por la mañana, muy cerca. | Dá para esquiar de manhã, bem perto.
    El Gran Bazar tiene kilómetros de pasillos. | O Grande Bazar tem quilômetros de corredores.
    La antigua embajada de Estados Unidos es un museo contra Estados Unidos. | A antiga embaixada dos Estados Unidos é um museu contra os Estados Unidos.
    La película Argo pasa en mí. | O filme Argo se passa em mim.
    La torre Milad mide más de 400 metros. | A torre Milad mede mais de 400 metros.
    El monte Damavand se ve en los días limpios. | O monte Damavand é visto nos dias limpos.
    Soy la capital de Irán. | Sou a capital do Irã.`),
  card('nepal', 'Katmandú', 'Katmandu', [], `
    Mi nombre viene de un templo hecho con la madera de un solo árbol. | Meu nome vem de um templo feito com a madeira de uma só árvore.
    Los hippies de los sesenta terminaban aquí su viaje. | Os hippies dos anos sessenta terminavam aqui a sua viagem.
    Los monos mandan en el templo de Swayambhunath. | Os macacos mandam no templo de Swayambhunath.
    Los ojos de Buda te miran desde una estupa blanca. | Os olhos de Buda olham para você de uma estupa branca.
    Las cremaciones se hacen a la orilla del río Bagmati. | As cremações são feitas à beira do rio Bagmati.
    El barrio de Thamel vende botas y mochilas. | O bairro de Thamel vende botas e mochilas.
    Mi plaza Durbar sufrió mucho en 2015. | Minha praça Durbar sofreu muito em 2015.
    Aquí vive una niña diosa, la Kumari. | Aqui mora uma menina deusa, a Kumari.
    Los alpinistas pasan por mí antes del Everest. | Os alpinistas passam por mim antes do Everest.
    Soy la capital de Nepal. | Sou a capital do Nepal.`),
  card('ethiopia', 'Adís Abeba', 'Adis Abeba', ['Addis Abeba', 'Addis Ababa'], `
    Mi nombre quiere decir "flor nueva". | Meu nome quer dizer "flor nova".
    Una emperatriz me fundó por sus aguas calientes. | Uma imperatriz me fundou por causa das águas quentes.
    Los huesos de Lucy están en mi museo. | Os ossos de Lucy estão no meu museu.
    El Merkato es uno de los mercados más grandes de África. | O Merkato é um dos maiores mercados da África.
    Estoy a más de 2.300 metros de altura. | Fico a mais de 2.300 metros de altitude.
    Los corredores entrenan en la colina de Entoto. | Os corredores treinam na colina de Entoto.
    Un gran concierto celebró aquí los 60 años de Bob Marley, en 2005. | Um grande show comemorou aqui os 60 anos de Bob Marley, em 2005.
    Un tren ligero, hecho por China, me cruza. | Um trem leve, feito pela China, me atravessa.
    La Unión Africana tiene su sede en mí. | A União Africana tem a sua sede em mim.
    Soy la capital de Etiopía. | Sou a capital da Etiópia.`),
  card('angola', 'Luanda', 'Luanda', [], `
    Nací en 1576, y Paulo Dias de Novais me fundó. | Nasci em 1576, fundada por Paulo Dias de Novais.
    De mi puerto salieron muchísimos esclavos hacia Brasil. | Do meu porto saíram muitíssimos escravos para o Brasil.
    Fui varias veces la ciudad más cara del mundo para extranjeros. | Fui várias vezes a cidade mais cara do mundo para estrangeiros.
    Los holandeses me ocuparon siete años. | Os holandeses me ocuparam sete anos.
    La fortaleza de San Miguel mira la bahía. | A fortaleza de São Miguel olha para a baía.
    El mausoleo de Agostinho Neto parece un cohete. | O mausoléu de Agostinho Neto parece um foguete.
    Los barrios pobres se llaman musseques. | Os bairros pobres se chamam musseques.
    Una lengua de arena, la Isla, tiene playas y bares. | Uma língua de areia, a Ilha, tem praias e bares.
    El kuduro suena en mis taxis azules y blancos. | O kuduro toca nos meus táxis azuis e brancos.
    Soy la capital de Angola. | Sou a capital de Angola.`),
  card('qatar', 'Doha', 'Doha', [], `
    Un oso amarillo gigante con lámpara duerme en mi aeropuerto. | Um urso amarelo gigante com abajur fica no meu aeroporto.
    El Museo Nacional tiene forma de rosa del desierto. | O Museu Nacional tem forma de rosa do deserto.
    Hace cien años yo era un pueblo de buscadores de perlas. | Há cem anos eu era uma vila de buscadores de pérolas.
    El zoco Waqif vende halcones y especias. | O souq Waqif vende falcões e especiarias.
    Un centro comercial mío tiene góndolas como Venecia. | Um shopping meu tem gôndolas como Veneza.
    Una isla artificial se llama La Perla. | Uma ilha artificial se chama A Pérola.
    El Museo de Arte Islámico es de I. M. Pei. | O Museu de Arte Islâmica é de I. M. Pei.
    Estados Unidos y los talibanes firmaron aquí en 2020. | Os Estados Unidos e o Talibã assinaram aqui em 2020.
    Muchos aviones entre Asia y América paran en mí. | Muitos aviões entre a Ásia e a América param em mim.
    Soy la capital de Catar. | Sou a capital do Catar.`),
  card('jamaica', 'Kingston', 'Kingston', [], `
    Nací cuando un terremoto hundió la ciudad pirata de Port Royal. | Nasci quando um terremoto afundou a cidade pirata de Port Royal.
    Tengo uno de los puertos naturales más grandes del mundo. | Tenho um dos maiores portos naturais do mundo.
    El barrio de Trench Town sale en "No Woman, No Cry". | O bairro de Trench Town aparece em "No Woman, No Cry".
    La casa de uno de los primeros millonarios negros del Caribe, Devon House, vende helados. | A casa de um dos primeiros milionários negros do Caribe, Devon House, vende sorvetes.
    Studio One grabó aquí a las primeras estrellas. | O Studio One gravou aqui as primeiras estrelas.
    Las Montañas Azules se ven detrás de mí. | As Montanhas Azuis aparecem atrás de mim.
    Los atletas más rápidos entrenan en mi Estadio Nacional. | Os atletas mais rápidos treinam no meu Estádio Nacional.
    Hay una ciudad con mi nombre en Canadá. | Há uma cidade com o meu nome no Canadá.
    El museo de Bob Marley está en su casa. | O museu de Bob Marley fica na casa dele.
    Soy la capital de Jamaica. | Sou a capital da Jamaica.`),
  card('costa-rica', 'San José', 'San José', [], `
    Mi teatro nacional se pagó con un impuesto al café. | Meu teatro nacional foi pago com um imposto sobre o café.
    El techo del teatro muestra una cosecha con errores. | O teto do teatro mostra uma colheita com erros.
    Las direcciones aquí no tienen calle: "cien metros al norte de la iglesia". | Os endereços aqui não têm rua: "cem metros ao norte da igreja".
    El Museo del Jade es muy completo. | O Museu do Jade é muito completo.
    El Museo del Oro está debajo de una plaza. | O Museu do Ouro fica debaixo de uma praça.
    Fui de las primeras ciudades con luz eléctrica en la calle. | Fui uma das primeiras cidades com luz elétrica na rua.
    Cartago tenía mi puesto antes de 1823. | Cartago tinha o meu posto antes de 1823.
    Estoy en el Valle Central, entre volcanes. | Fico no Vale Central, entre vulcões.
    Llevo el nombre del padre de Jesús, el carpintero. | Levo o nome do pai de Jesus, o carpinteiro.
    Soy la capital de Costa Rica. | Sou a capital da Costa Rica.`),
  card('romania', 'Bucarest', 'Bucareste', [], `
    Un pastor llamado Bucur me fundó, dicen. | Um pastor chamado Bucur me fundou, dizem.
    Movieron iglesias enteras sobre rieles para salvarlas. | Moveram igrejas inteiras sobre trilhos para salvá-las.
    Me llamaban la "pequeña París". | Me chamavam de "pequena Paris".
    Tengo mi propio Arco del Triunfo. | Tenho o meu próprio Arco do Triunfo.
    Michael Jackson me confundió con otra capital en un concierto. | Michael Jackson me confundiu com outra capital num show.
    El Palacio del Parlamento tiene más de mil habitaciones. | O Palácio do Parlamento tem mais de mil cômodos.
    El Steaua ganó la Copa de Europa en Sevilla, en 1986. | O Steaua ganhou a Copa da Europa em Sevilha, em 1986.
    Vlad el Empalador vivió en mi corte vieja. | Vlad, o Empalador, viveu na minha corte antiga.
    Mucha gente me confunde con Budapest. | Muita gente me confunde com Budapeste.
    Soy la capital de Rumania. | Sou a capital da Romênia.`),
])
