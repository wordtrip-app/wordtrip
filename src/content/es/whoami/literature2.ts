import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Literatura 2 Clássicos (shop deck, 🎁 Premium): half are classics written in
// Spanish, half are world classics by the title they have in Spanish.
// Each line: the clue | its Portuguese translation.

export const LITERATURE_2 = cards('literature-2', [
  card('don-quixote', 'Don Quijote de la Mancha', 'Dom Quixote', ['Don Quijote', 'El Quijote', 'Quijote', 'El ingenioso hidalgo Don Quijote de la Mancha'], `
    Mi autor tenía una mano herida desde la batalla de Lepanto. | Meu autor tinha uma mão ferida desde a batalha de Lepanto.
    Otro escritor publicó una segunda parte falsa antes que él. | Outro escritor publicou uma segunda parte falsa antes dele.
    Un cura y un barbero queman muchos libros. | Um padre e um barbeiro queimam muitos livros.
    Mi héroe usa un plato de barbero como casco. | Meu herói usa uma bacia de barbeiro como capacete.
    Dulcinea es, en realidad, una campesina del Toboso. | Dulcineia é, na verdade, uma camponesa de Toboso.
    Su caballo flaco se llama Rocinante. | O cavalo magro dele se chama Rocinante.
    "En un lugar de..." es mi principio. | "Num lugar de..." é o meu começo.
    Leer demasiado le secó el cerebro al protagonista. | Ler demais secou o cérebro do protagonista.
    Sancho Panza lo acompaña en su burro. | Sancho Pança o acompanha no seu burro.
    Un caballero lucha contra molinos de viento. | Um cavaleiro luta contra moinhos de vento.`),
  card('one-hundred-years-of-solitude', 'Cien años de soledad', 'Cem Anos de Solidão', [], `
    Un hombre siempre va seguido por mariposas amarillas. | Um homem é sempre seguido por borboletas amarelas.
    Un galeón español aparece en medio de la selva. | Um galeão espanhol aparece no meio da selva.
    Una enfermedad hace que todo el pueblo olvide el nombre de las cosas. | Uma doença faz o povoado inteiro esquecer o nome das coisas.
    Remedios sube al cielo con las sábanas. | Remédios sobe ao céu com os lençóis.
    El último de la familia nace con cola de cerdo. | O último da família nasce com rabo de porco.
    Un gitano llamado Melquíades trae imanes y un catalejo. | Um cigano chamado Melquíades traz ímãs e uma luneta.
    El coronel Aureliano hace pescaditos de oro. | O coronel Aureliano faz peixinhos de ouro.
    Un padre llevó a su hijo a conocer el hielo. | Um pai levou o filho para conhecer o gelo.
    La familia Buendía vive en Macondo. | A família Buendía mora em Macondo.
    Soy la novela más famosa de Gabriel García Márquez. | Sou o romance mais famoso de Gabriel García Márquez.`),
  card('el-amor-en-los-tiempos-del-colera', 'El amor en los tiempos del cólera', 'O Amor nos Tempos do Cólera', [], `
    Mi primera frase habla del olor de las almendras amargas. | Minha primeira frase fala do cheiro das amêndoas amargas.
    Un médico muere por perseguir a un loro. | Um médico morre por perseguir um papagaio.
    Los padres de mi autor inspiraron la historia. | Os pais do meu autor inspiraram a história.
    El protagonista trabaja en telégrafos y escribe cartas para otros. | O protagonista trabalha nos telégrafos e escreve cartas para os outros.
    Él anota en cuadernos cientos de aventuras. | Ele anota em cadernos centenas de aventuras.
    Al final, un barco sube y baja por el río Magdalena. | No fim, um barco sobe e desce o rio Magdalena.
    Fermina Daza se casa con otro. | Fermina Daza se casa com outro.
    Florentino Ariza espera más de cincuenta años. | Florentino Ariza espera mais de cinquenta anos.
    García Márquez me publicó en 1985. | García Márquez me publicou em 1985.
    Mi título une una pasión con una epidemia. | Meu título junta uma paixão com uma epidemia.`),
  card('la-casa-de-los-espiritus', 'La casa de los espíritus', 'A Casa dos Espíritos', [], `
    Nací como una carta para un abuelo de casi cien años. | Nasci como uma carta para um avô de quase cem anos.
    Una mujer decide no hablar durante nueve años. | Uma mulher decide não falar durante nove anos.
    Barrabás, un perro enorme, llega por mar. | Barrabás, um cachorro enorme, chega pelo mar.
    Rosa tiene el pelo verde. | Rosa tem o cabelo verde.
    Clara mueve un salero sin tocarlo. | Clara move um saleiro sem tocá-lo.
    Esteban Trueba es rico, duro y violento. | Esteban Trueba é rico, duro e violento.
    El Poeta y el Presidente nunca tienen nombre. | O Poeta e o Presidente nunca têm nome.
    Un golpe militar cambia la vida de Alba. | Um golpe militar muda a vida de Alba.
    Fui la primera novela de Isabel Allende. | Fui o primeiro romance de Isabel Allende.
    Mi título habla de un hogar con fantasmas. | Meu título fala de um lar com fantasmas.`),
  card('pedro-paramo', 'Pedro Páramo', 'Pedro Páramo', [], `
    Tengo poco más de cien páginas, y nadie me entiende a la primera. | Tenho pouco mais de cem páginas, e ninguém me entende de primeira.
    Mi autor casi no publicó nada más. | Meu autor quase não publicou mais nada.
    García Márquez me sabía de memoria. | García Márquez me sabia de cor.
    El narrador muere a la mitad del libro. | O narrador morre na metade do livro.
    Las voces salen de las tumbas. | As vozes saem dos túmulos.
    Susana San Juan es el amor imposible. | Susana San Juan é o amor impossível.
    Un hijo le promete a su madre buscar a su padre. | Um filho promete à mãe procurar o pai.
    Todos en el pueblo de Comala están muertos. | Todos no povoado de Comala estão mortos.
    Me escribió el mexicano Juan Rulfo. | Fui escrito pelo mexicano Juan Rulfo.
    Llevo el nombre de un cacique, un "rencor vivo". | Levo o nome de um coronel, um "rancor vivo".`),
  card('rayuela', 'Rayuela', 'O Jogo da Amarelinha', [], `
    Un capítulo mío está escrito en una lengua inventada, el glíglico. | Um capítulo meu está escrito numa língua inventada, o glíglico.
    Puedes empezar por el capítulo 73. | Você pode começar pelo capítulo 73.
    Un tablón une dos ventanas en Buenos Aires. | Uma tábua une duas janelas em Buenos Aires.
    El Club de la Serpiente escucha jazz toda la noche. | O Clube da Serpente ouve jazz a noite toda.
    Un bebé llamado Rocamadour muere. | Um bebê chamado Rocamadour morre.
    "¿Encontraría a la Maga?", empieza una parte. | "Encontraria a Maga?", começa uma parte.
    Horacio Oliveira camina por París. | Horacio Oliveira caminha por Paris.
    El lector elige el orden de la lectura. | O leitor escolhe a ordem da leitura.
    Me escribió Julio Cortázar. | Fui escrito por Julio Cortázar.
    Mi título es un juego de niños que se salta en el suelo. | Meu título é uma brincadeira de criança que se pula no chão.`),
  card('la-ciudad-y-los-perros', 'La ciudad y los perros', 'A Cidade e os Cachorros', [], `
    Los militares quemaron mil ejemplares míos. | Os militares queimaram mil exemplares meus.
    Todo empieza con el robo de un examen de química. | Tudo começa com o roubo de uma prova de química.
    Un estudiante gana dinero con cartas de amor. | Um estudante ganha dinheiro com cartas de amor.
    La Malpapeada es una perrita de verdad. | A Malpapeada é uma cachorrinha de verdade.
    Al Esclavo le disparan en unas maniobras. | Atiram no Escravo durante umas manobras.
    El Jaguar es el jefe del Círculo. | O Jaguar é o chefe do Círculo.
    Alberto, el Poeta, denuncia a un compañero. | Alberto, o Poeta, denuncia um colega.
    Todo pasa en el colegio militar Leoncio Prado, en Lima. | Tudo acontece no colégio militar Leoncio Prado, em Lima.
    Fui la primera novela de Mario Vargas Llosa. | Fui o primeiro romance de Mario Vargas Llosa.
    Así llaman, como a unos animales, a los alumnos de primer año. | Assim chamam, como a uns animais, os alunos do primeiro ano.`),
  card('el-tunel', 'El túnel', 'O Túnel', ['Túnel'], `
    Albert Camus me recomendó en Francia. | Albert Camus me recomendou na França.
    Mi autor era físico antes de ser escritor. | Meu autor era físico antes de ser escritor.
    Una pequeña ventana en un cuadro lo empieza todo. | Uma pequena janela num quadro começa tudo.
    El culpable confiesa en la primera línea. | O culpado confessa na primeira linha.
    El marido de ella es ciego. | O marido dela é cego.
    Los celos llenan cada página. | O ciúme enche cada página.
    María Iribarne es la única que entiende la pintura. | María Iribarne é a única que entende o quadro.
    Juan Pablo Castel es pintor y asesino. | Juan Pablo Castel é pintor e assassino.
    Me escribió el argentino Ernesto Sabato. | Fui escrito pelo argentino Ernesto Sabato.
    Mi título es un paso oscuro y solitario bajo la tierra. | Meu título é uma passagem escura e solitária debaixo da terra.`),
  card('como-agua-para-chocolate', 'Como agua para chocolate', 'Como Água para Chocolate', [], `
    Tengo doce capítulos, uno por mes. | Tenho doze capítulos, um por mês.
    La protagonista nació entre cebollas, llorando. | A protagonista nasceu entre cebolas, chorando.
    Un pastel de boda hace vomitar a los invitados. | Um bolo de casamento faz os convidados vomitarem.
    Gertrudis se va desnuda con un soldado. | Gertrudis vai embora nua com um soldado.
    La hija menor no puede casarse: debe cuidar a la madre. | A filha caçula não pode se casar: tem de cuidar da mãe.
    Pedro se casa con la hermana para estar cerca. | Pedro se casa com a irmã para ficar perto.
    Las codornices con pétalos de rosa encienden la pasión. | As codornas com pétalas de rosa acendem a paixão.
    Cada parte empieza con una receta. | Cada parte começa com uma receita.
    Tita pone sus sentimientos en la comida. | Tita põe os sentimentos dela na comida.
    Soy la novela mexicana de Laura Esquivel. | Sou o romance mexicano de Laura Esquivel.`),
  card('lazarillo-de-tormes', 'Lazarillo de Tormes', 'Lazarilho de Tormes', ['El Lazarillo de Tormes', 'El Lazarillo', 'Lazarillo', 'La vida de Lazarillo de Tormes'], `
    Nadie sabe quién me escribió. | Ninguém sabe quem me escreveu.
    La Inquisición me prohibió. | A Inquisição me proibiu.
    Goya pintó una de mis escenas. | Goya pintou uma das minhas cenas.
    Un cura guarda el pan en un arca con llave. | Um padre guarda o pão numa arca com chave.
    Un escudero prefiere pasar hambre antes que trabajar. | Um escudeiro prefere passar fome a trabalhar.
    Hay una pelea por unas uvas: "de dos en dos". | Há uma briga por umas uvas: "de duas em duas".
    Un toro de piedra enseña la primera lección. | Um touro de pedra ensina a primeira lição.
    Termino en Toledo, con un trabajo de pregonero. | Termino em Toledo, com um emprego de pregoeiro.
    Un niño pobre sirve a un ciego muy cruel. | Um menino pobre serve a um cego muito cruel.
    Soy la primera novela picaresca de España. | Sou o primeiro romance picaresco da Espanha.`),
  card('la-celestina', 'La Celestina', 'A Celestina', ['Celestina', 'Tragicomedia de Calisto y Melibea'], `
    Un halcón perdido provoca el primer encuentro. | Um falcão perdido provoca o primeiro encontro.
    Un hilo con un hechizo ablanda el corazón de una joven. | Um fio com um feitiço amolece o coração de uma jovem.
    Una cadena de oro termina en un asesinato. | Uma corrente de ouro termina num assassinato.
    Mi autor, Fernando de Rojas, dijo que encontró el primer acto. | Meu autor, Fernando de Rojas, disse que encontrou o primeiro ato.
    El enamorado se cae de una escalera. | O apaixonado cai de uma escada.
    Los criados, Pármeno y Sempronio, solo piensan en el dinero. | Os criados, Pármeno e Semprônio, só pensam no dinheiro.
    Ella salta desde una torre. | Ela pula de uma torre.
    Me publicaron en 1499. | Fui publicada em 1499.
    Calisto ama a Melibea. | Calisto ama Melibea.
    Mi nombre es hoy, en español, una mujer que une parejas. | Meu nome é hoje, em espanhol, uma mulher que junta casais.`),
  card('martin-fierro', 'Martín Fierro', 'Martín Fierro', ['El gaucho Martín Fierro'], `
    Mi segunda parte se llama "La vuelta". | Minha segunda parte se chama "La vuelta" (A volta).
    Un sargento cambia de bando en plena pelea. | Um sargento muda de lado em plena briga.
    El Viejo Vizcacha da consejos muy malos. | O Velho Vizcacha dá conselhos muito ruins.
    "Los hermanos sean unidos" es uno de mis versos. | "Os irmãos sejam unidos" é um dos meus versos.
    Un premio de cine y televisión lleva mi nombre. | Um prêmio de cinema e televisão leva o meu nome.
    Al héroe lo mandan a la fuerza a la frontera. | O herói é mandado à força para a fronteira.
    "Aquí me pongo a cantar", empiezo. | "Aqui me ponho a cantar", eu começo.
    José Hernández me escribió en 1872. | José Hernández me escreveu em 1872.
    Estoy escrito en verso, con guitarra. | Sou escrito em verso, com violão.
    Soy el poema del gaucho argentino. | Sou o poema do gaúcho argentino.`),
  card('bodas-de-sangre', 'Bodas de sangre', 'Bodas de Sangue', ['Boda de sangre'], `
    Una noticia de periódico de 1928 me inspiró. | Uma notícia de jornal de 1928 me inspirou.
    Solo un personaje tiene nombre: Leonardo. | Só um personagem tem nome: Leonardo.
    La Muerte aparece como una mendiga. | A Morte aparece como uma mendiga.
    La Luna es un leñador joven con la cara blanca. | A Lua é um lenhador jovem de rosto branco.
    La Madre odia las navajas. | A Mãe odeia as navalhas.
    Una canción de cuna habla de un caballo que no quiere agua. | Uma canção de ninar fala de um cavalo que não quer água.
    Los dos hombres mueren en el bosque. | Os dois homens morrem no bosque.
    La Novia huye a caballo con su antiguo amor. | A Noiva foge a cavalo com o seu antigo amor.
    Soy una obra de teatro de Federico García Lorca. | Sou uma peça de teatro de Federico García Lorca.
    Mi título une una fiesta y una herida. | Meu título junta uma festa e uma ferida.`),
  card('la-vida-es-suenho', 'La vida es sueño', 'A Vida é Sonho', [], `
    Rosaura llega vestida de hombre a buscar su honor. | Rosaura chega vestida de homem para buscar sua honra.
    Un rey cree demasiado en las estrellas. | Um rei acredita demais nas estrelas.
    Toda la acción pasa en una Polonia imaginaria. | Toda a ação acontece numa Polônia imaginária.
    Clarín, el gracioso, muere escondido. | Clarín, o engraçado, morre escondido.
    Tiran a un criado por el balcón. | Jogam um criado pela sacada.
    Un príncipe crece encadenado en una torre. | Um príncipe cresce acorrentado numa torre.
    Lo duermen para llevarlo al palacio. | Fazem-no dormir para levá-lo ao palácio.
    "¿Qué es la vida? Un frenesí", dice Segismundo. | "O que é a vida? Um frenesi", diz Segismundo.
    Me escribió Calderón de la Barca. | Fui escrita por Calderón de la Barca.
    Mi título compara nuestra existencia con lo que vemos al dormir. | Meu título compara nossa existência com o que vemos ao dormir.`),
  card('platero-y-yo', 'Platero y yo', 'Platero e Eu', [], `
    Mi autor supo del Nobel mientras su esposa moría. | Meu autor soube do Nobel enquanto a esposa morria.
    Cada capítulo es corto como un poema. | Cada capítulo é curto como um poema.
    Moguer, en Huelva, es mi pueblo. | Moguer, em Huelva, é o meu povoado.
    Los niños gritan: "¡El loco!" | As crianças gritam: "O louco!"
    Hay mariposas, granadas e higos en mis páginas. | Há borboletas, romãs e figos nas minhas páginas.
    Él come mandarinas y uvas moscateles. | Ele come tangerinas e uvas moscatéis.
    Mi amigo descansa al final bajo un pino. | Meu amigo descansa no fim debaixo de um pinheiro.
    "Es pequeño, peludo, suave", empiezo. | "É pequeno, peludo, macio", eu começo.
    Me escribió Juan Ramón Jiménez. | Fui escrito por Juan Ramón Jiménez.
    Soy la historia de un poeta y su burro. | Sou a história de um poeta e seu burro.`),
  card('veinte-poemas-de-amor', 'Veinte poemas de amor y una canción desesperada', 'Vinte Poemas de Amor e uma Canção Desesperada', ['Veinte poemas de amor', '20 poemas de amor y una canción desesperada', '20 poemas de amor'], `
    Mi autor me publicó con solo diecinueve años. | Meu autor me publicou com só dezenove anos.
    Muchas parejas me copiaron en sus cartas. | Muitos casais me copiaram nas suas cartas.
    El mar y los pinos del sur de Chile están en mis páginas. | O mar e os pinheiros do sul do Chile estão nas minhas páginas.
    "Me gustas cuando callas" es una de mis partes. | "Gosto de você quando se cala" é uma das minhas partes.
    "Es tan corto el amor, y es tan largo el olvido." | "É tão curto o amor, e é tão longo o esquecimento."
    "Puedo escribir los versos más tristes esta noche." | "Posso escrever os versos mais tristes esta noite."
    Salí en 1924. | Saí em 1924.
    Mi autor ganó el Nobel en 1971. | Meu autor ganhou o Nobel em 1971.
    Me escribió Pablo Neruda. | Fui escrito por Pablo Neruda.
    Mi título tiene dos números: con ellos sumas veintiuno. | Meu título tem dois números: com eles você soma vinte e um.`),
  card('wuthering-heights', 'Cumbres borrascosas', 'O Morro dos Ventos Uivantes', [], `
    Mi autora murió un año después de publicarme. | Minha autora morreu um ano depois de me publicar.
    Una criada le cuenta todo a un inquilino. | Uma criada conta tudo a um inquilino.
    Una mano fría toca la ventana en la noche. | Uma mão fria toca a janela à noite.
    Un padre trae a un niño abandonado de Liverpool. | Um pai traz um menino abandonado de Liverpool.
    Él vuelve rico y con ganas de venganza. | Ele volta rico e com vontade de vingança.
    Las dos casas están en los páramos de Yorkshire. | As duas casas ficam nas charnecas de Yorkshire.
    Kate Bush me cantó con una voz muy aguda. | Kate Bush me cantou com uma voz muito aguda.
    Catherine dice: "Yo soy Heathcliff". | Catherine diz: "Eu sou Heathcliff".
    Soy la única novela de Emily Brontë. | Sou o único romance de Emily Brontë.
    Mi título en español habla de montañas altas y mal tiempo. | Meu título em espanhol fala de montanhas altas e mau tempo.`),
  card('pride-and-prejudice', 'Orgullo y prejuicio', 'Orgulho e Preconceito', [], `
    Mi primera edición decía solo "por una dama". | Minha primeira edição dizia só "por uma dama".
    El señor Collins propone matrimonio de forma ridícula. | O senhor Collins pede em casamento de um jeito ridículo.
    Lydia se escapa con un oficial. | Lydia foge com um oficial.
    Existe una versión de mí con zombis. | Existe uma versão de mim com zumbis.
    La madre solo quiere casar a sus cinco hijas. | A mãe só quer casar as suas cinco filhas.
    Bridget Jones copió mi historia. | Bridget Jones copiou a minha história.
    En un baile, él dice que ella no es tan bonita. | Num baile, ele diz que ela não é tão bonita.
    Elizabeth Bennet rechaza al señor Darcy. | Elizabeth Bennet rejeita o senhor Darcy.
    Me escribió Jane Austen. | Fui escrito por Jane Austen.
    Mi título son dos defectos que impiden el amor. | Meu título são dois defeitos que impedem o amor.`),
  card('the-little-prince', 'El principito', 'O Pequeno Príncipe', ['Principito'], `
    Antoine, mi autor, desapareció con su avión en 1944. | Antoine, meu autor, desapareceu com o seu avião em 1944.
    Los adultos ven un sombrero donde hay una boa con un elefante. | Os adultos veem um chapéu onde há uma jiboia com um elefante.
    Un hombre cuenta estrellas y cree que son suyas. | Um homem conta estrelas e acha que são dele.
    Los baobabs son un peligro para un planeta pequeño. | Os baobás são um perigo para um planeta pequeno.
    El farolero enciende y apaga sin descanso. | O acendedor de lampiões acende e apaga sem descanso.
    Un piloto cae en el desierto. | Um piloto cai no deserto.
    "Dibújame un cordero", pide un niño. | "Desenha um carneiro para mim", pede um menino.
    Un zorro quiere que lo domestiquen. | Uma raposa quer ser cativada.
    Una rosa espera en el asteroide B 612. | Uma rosa espera no asteroide B 612.
    "Lo esencial es invisible a los ojos." | "O essencial é invisível aos olhos."`),
  card('the-old-man-and-the-sea', 'El viejo y el mar', 'O Velho e o Mar', [], `
    Un muchacho llamado Manolín trae café y cariño. | Um rapaz chamado Manolín traz café e carinho.
    El protagonista sueña con leones en África. | O protagonista sonha com leões na África.
    Admira a DiMaggio, el jugador de béisbol. | Ele admira DiMaggio, o jogador de beisebol.
    Hace 84 días que no tiene suerte. | Faz 84 dias que ele não tem sorte.
    Las manos le sangran por la cuerda. | As mãos dele sangram por causa da corda.
    Al final solo queda un esqueleto enorme. | No fim só resta um esqueleto enorme.
    Los tiburones se comen el premio. | Os tubarões comem o prêmio.
    Santiago pesca solo, frente a Cuba. | Santiago pesca sozinho, em frente a Cuba.
    Me escribió Ernest Hemingway. | Fui escrito por Ernest Hemingway.
    Un pescador de mucha edad lucha con un pez gigante. | Um pescador de muita idade luta com um peixe gigante.`),
  card('animal-farm', 'Rebelión en la granja', 'A Revolução dos Bichos', [], `
    Varias editoriales me rechazaron por miedo a molestar a un aliado. | Várias editoras me rejeitaram por medo de incomodar um aliado.
    Un sueño del Viejo Mayor lo empieza todo. | Um sonho do Velho Major começa tudo.
    Boxer repite: "Trabajaré más". | Boxer repete: "Vou trabalhar mais".
    Las reglas de la pared cambian de noche. | As regras da parede mudam à noite.
    Construyen un molino varias veces. | Constroem um moinho várias vezes.
    El señor Jones bebe demasiado y lo pierde todo. | O senhor Jones bebe demais e perde tudo.
    Napoleón echa a Snowball con unos perros. | Napoleão expulsa Bola de Neve com uns cachorros.
    "Todos son iguales, pero algunos son más iguales que otros." | "Todos são iguais, mas alguns são mais iguais que outros."
    Me escribió George Orwell. | Fui escrito por George Orwell.
    Los cerdos toman el poder y viven como los hombres. | Os porcos tomam o poder e vivem como os homens.`),
  card('to-kill-a-mockingbird', 'Matar a un ruiseñor', 'O Sol é para Todos', ['Matar un ruiseñor'], `
    Mi autora esperó 55 años para publicar otro libro. | Minha autora esperou 55 anos para publicar outro livro.
    Un amigo de infancia, Dill, está inspirado en Truman Capote. | Um amigo de infância, Dill, é inspirado em Truman Capote.
    Los niños encuentran regalos en el hueco de un árbol. | As crianças encontram presentes no buraco de uma árvore.
    El vecino Boo Radley nunca sale de casa. | O vizinho Boo Radley nunca sai de casa.
    Un disfraz de jamón salva una vida. | Uma fantasia de presunto salva uma vida.
    Todo pasa en Alabama, en los años treinta. | Tudo acontece no Alabama, nos anos trinta.
    Tom Robinson es acusado sin pruebas. | Tom Robinson é acusado sem provas.
    Una niña, Scout, cuenta la historia. | Uma menina, Scout, conta a história.
    Atticus Finch defiende a un hombre negro. | Atticus Finch defende um homem negro.
    Mi título es un crimen contra un pájaro que canta. | Meu título é um crime contra um pássaro que canta.`),
  card('the-catcher-in-the-rye', 'El guardián entre el centeno', 'O Apanhador no Campo de Centeio', ['El cazador oculto', 'Guardián entre el centeno'], `
    Mi autor vivió escondido durante décadas. | Meu autor viveu escondido durante décadas.
    El asesino de John Lennon me llevaba consigo. | O assassino de John Lennon me levava com ele.
    Una gorra roja de caza protege a mi héroe. | Um boné vermelho de caça protege o meu herói.
    ¿Adónde van los patos en invierno?, pregunta él. | Para onde vão os patos no inverno?, ele pergunta.
    Lo expulsan de otro colegio. | Ele é expulso de mais um colégio.
    Casi todos los adultos le parecen falsos. | Quase todos os adultos lhe parecem falsos.
    Camina solo por Nueva York antes de Navidad. | Ele anda sozinho por Nova York antes do Natal.
    Phoebe es su hermana pequeña. | Phoebe é a irmã pequena dele.
    Holden Caulfield cuenta la historia. | Holden Caulfield conta a história.
    J. D. Salinger me escribió, y mi título tiene un cereal. | J. D. Salinger me escreveu, e meu título tem um cereal.`),
  card('brave-new-world', 'Un mundo feliz', 'Admirável Mundo Novo', ['Mundo feliz'], `
    Mi título original viene de La tempestad, de Shakespeare. | Meu título original vem de A Tempestade, de Shakespeare.
    Los años se cuentan desde Henry Ford. | Os anos são contados a partir de Henry Ford.
    Los bebés nacen en frascos. | Os bebês nascem em frascos.
    Decir "madre" es una grosería. | Dizer "mãe" é um palavrão.
    Los Alfa mandan y los Épsilon obedecen. | Os Alfas mandam e os Ípsilons obedecem.
    Hay lecciones mientras los niños duermen. | Há lições enquanto as crianças dormem.
    John, el Salvaje, no soporta la civilización. | John, o Selvagem, não suporta a civilização.
    Una pastilla llamada soma quita la tristeza. | Um comprimido chamado soma tira a tristeza.
    Me escribió Aldous Huxley. | Fui escrito por Aldous Huxley.
    Mi título en español promete alegría para todo el planeta. | Meu título em espanhol promete alegria para o planeta inteiro.`),
  card('gone-with-the-wind', 'Lo que el viento se llevó', 'E o Vento Levou', [], `
    Mi autora empezó a escribirme con un tobillo lastimado. | Minha autora começou a me escrever com o tornozelo machucado.
    Un vestido nace de unas cortinas verdes. | Um vestido nasce de umas cortinas verdes.
    Ella ama a Ashley, que se casa con Melanie. | Ela ama Ashley, que se casa com Melanie.
    Atlanta arde en llamas. | Atlanta arde em chamas.
    Tara no es una mujer, sino una plantación. | Tara não é uma mulher, e sim uma fazenda.
    "Nunca volveré a pasar hambre", jura ella. | "Nunca mais vou passar fome", jura ela.
    La Guerra Civil de Estados Unidos lo cambia todo. | A Guerra Civil dos Estados Unidos muda tudo.
    Rhett Butler dice que no le importa. | Rhett Butler diz que não se importa.
    Scarlett O'Hara piensa que mañana será otro día. | Scarlett O'Hara pensa que amanhã será outro dia.
    Mi título es todo lo perdido en una corriente de aire. | Meu título é tudo o que se perdeu numa corrente de ar.`),
  card('crime-and-punishment', 'Crimen y castigo', 'Crime e Castigo', [], `
    Mi autor pasó años en una prisión de Siberia. | Meu autor passou anos numa prisão da Sibéria.
    Un sueño muestra a un caballo golpeado hasta morir. | Um sonho mostra um cavalo espancado até a morte.
    El investigador Porfiri juega como un gato con un ratón. | O investigador Porfíri brinca como um gato com um rato.
    El protagonista cree que los grandes hombres pueden todo. | O protagonista acha que os grandes homens podem tudo.
    Marmeládov bebe el dinero de su familia. | Marmeládov bebe o dinheiro da família.
    Una vieja prestamista guarda joyas. | Uma velha agiota guarda joias.
    Sonia lee la historia de Lázaro. | Sônia lê a história de Lázaro.
    Raskólnikov usa un hacha. | Raskólnikov usa um machado.
    Me escribió Dostoievski, en San Petersburgo. | Fui escrito por Dostoiévski, em São Petersburgo.
    Mi título es lo que haces mal y lo que pagas por eso. | Meu título é o que você faz de errado e o que paga por isso.`),
  card('little-women', 'Mujercitas', 'Mulherzinhas', [], `
    Mi autora prefería escribir historias de miedo. | Minha autora preferia escrever histórias de terror.
    Unas limas prohibidas causan un castigo en la escuela. | Umas limas proibidas causam um castigo na escola.
    Una de ellas quema el manuscrito de otra. | Uma delas queima o manuscrito de outra.
    Jo vende su pelo para ayudar. | Jo vende o cabelo para ajudar.
    El padre está en la guerra. | O pai está na guerra.
    Regalan su desayuno de Navidad a una familia pobre. | Elas dão o café da manhã de Natal a uma família pobre.
    Laurie es el vecino rico y solo. | Laurie é o vizinho rico e solitário.
    Beth toca el piano y se enferma. | Beth toca piano e fica doente.
    Meg, Jo, Beth y Amy son hermanas. | Meg, Jo, Beth e Amy são irmãs.
    Me escribió Louisa May Alcott, y mi título termina en -itas. | Fui escrito por Louisa May Alcott, e meu título termina em -itas.`),
  card('lord-of-the-flies', 'El señor de las moscas', 'O Senhor das Moscas', ['Señor de las moscas'], `
    Mi autor era maestro de escuela. | Meu autor era professor de escola.
    Mi título es la traducción de Belcebú. | Meu título é a tradução de Belzebu.
    Quien tiene la caracola puede hablar. | Quem está com a concha pode falar.
    Los lentes de Piggy sirven para hacer fuego. | Os óculos de Piggy servem para fazer fogo.
    Creen que hay una bestia en la montaña. | Eles acham que há uma fera na montanha.
    Jack se pinta la cara y caza. | Jack pinta o rosto e caça.
    Una cabeza de cerdo está clavada en un palo. | Uma cabeça de porco está espetada numa estaca.
    Ralph quiere orden y rescate. | Ralph quer ordem e resgate.
    Unos niños se quedan solos en una isla. | Uns meninos ficam sozinhos numa ilha.
    Me escribió William Golding; mi título tiene unos insectos. | Fui escrito por William Golding; meu título tem uns insetos.`),
  card('treasure-island', 'La isla del tesoro', 'A Ilha do Tesouro', ['Isla del tesoro'], `
    Empecé con un mapa que mi autor dibujó para su hijastro. | Comecei com um mapa que meu autor desenhou para o enteado.
    Recibir la mancha negra es muy mala señal. | Receber a marca negra é um péssimo sinal.
    Un chico se esconde en un barril de manzanas. | Um garoto se esconde num barril de maçãs.
    Ben Gunn sueña con un pedazo de queso. | Ben Gunn sonha com um pedaço de queijo.
    El barco se llama La Hispaniola. | O navio se chama Hispaniola.
    "¡Ron, ron, ron, la botella de ron!" | "Rum, rum, rum, a garrafa de rum!"
    El loro grita: "¡Piezas de a ocho!" | O papagaio grita: "Peças de oito!"
    Jim Hawkins cuenta la aventura. | Jim Hawkins conta a aventura.
    John Silver tiene una sola pierna. | John Silver tem uma perna só.
    Me escribió Stevenson, con piratas que buscan oro enterrado. | Fui escrito por Stevenson, com piratas que procuram ouro enterrado.`),
  card('around-the-world-in-eighty-days', 'La vuelta al mundo en ochenta días', 'A Volta ao Mundo em 80 Dias', ['La vuelta al mundo en 80 días', 'Vuelta al mundo en 80 días'], `
    En España tuve una serie de dibujos con un león. | Na Espanha tive um desenho animado com um leão.
    Una periodista, Nellie Bly, me hizo de verdad en 72. | Uma jornalista, Nellie Bly, me fez de verdade em 72.
    El detective Fix persigue al hombre equivocado. | O detetive Fix persegue o homem errado.
    Salvan a la princesa Aouda en la India. | Salvam a princesa Aouda na Índia.
    Viajan un rato en elefante. | Eles viajam um pouco de elefante.
    El barco quema su propia madera para llegar. | O navio queima a própria madeira para chegar.
    Una apuesta en un club de Londres lo empieza todo. | Uma aposta num clube de Londres começa tudo.
    Viajar hacia el este regala un día. | Viajar para o leste dá um dia de presente.
    Phileas Fogg va con su criado Passepartout. | Phileas Fogg vai com o criado Passepartout.
    Me escribió Julio Verne, y hay que llegar a tiempo. | Fui escrito por Júlio Verne, e é preciso chegar a tempo.`),
])
