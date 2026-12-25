import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Filmes e séries: a third from Spain and Latin America, the rest by the title they
// have in Spanish (the other country's title counts too: Volver al futuro, Regreso al futuro).

export const SCREEN = cards('screen', [
  card('la-casa-de-papel', 'La casa de papel', 'La Casa de Papel', ['Money Heist'], `
    Al principio, un canal español me canceló y casi nadie me conocía.
    Mi narradora lleva el pelo corto y dispara primero.
    Un oso de peluche y un panda aparecen en mis planes.
    Todos mis protagonistas tienen nombres de ciudades.
    Río y Tokio se enamoran.
    El jefe del grupo es tímido y lleva gafas.
    Una vieja canción italiana, Bella ciao, volvió a ser famosa por mí.
    El Profesor lo planea todo.
    Mis ladrones llevan un mono rojo y una máscara de Dalí.
    Cuento un robo en la fábrica de billetes de España.`),
  card('el-chavo-del-8', 'El Chavo del 8', 'Chaves', ['El Chavo', 'El Chavo del Ocho'], `
    Mi título viene de un número de canal, no de un apartamento.
    Los niños de mi historia eran adultos.
    El cartero Jaimito quiere evitar la fatiga.
    Un señor debe catorce meses de alquiler.
    Una bruja vive en el número 71.
    Quico tiene los cachetes muy grandes.
    El profesor Jirafales siempre trae flores.
    Mi héroe sueña con una torta de jamón.
    Todo pasa en una vecindad con un barril.
    Soy la serie mexicana que Brasil vio durante décadas.`),
  card('el-laberinto-del-fauno', 'El laberinto del fauno', 'O Labirinto do Fauno', ['Laberinto del fauno'], `
    Gané tres premios Óscar en 2007.
    Una raíz con forma de bebé duerme en un tazón de leche.
    Mi capitán es más cruel que mis monstruos.
    La historia pasa en 1944, después de una guerra.
    Hay que cumplir tres pruebas antes de la luna llena.
    Un monstruo pálido tiene los ojos en las manos.
    Un insecto se convierte en hada.
    Mi protagonista es una niña llamada Ofelia.
    Me dirigió el mexicano Guillermo del Toro.
    Mi título tiene un ser con cuernos y un lugar para perderse.`),
  card('coco', 'Coco', 'Viva: A Vida é uma Festa', ['Viva'], `
    En Brasil me cambiaron el nombre para evitar una broma.
    Un perro sin pelo, Dante, acompaña al protagonista.
    Una familia de zapateros odia la música.
    Un puente de flores naranjas une dos mundos.
    Frida Kahlo aparece un momento.
    Miguel quiere ser como Ernesto de la Cruz.
    "Recuérdame" es mi canción más triste.
    Casi todos mis personajes son esqueletos.
    Mi título es el nombre de una bisabuela.
    Soy la película de Pixar sobre el Día de Muertos.`),
  card('roma', 'Roma', 'Roma', [], `
    Me hicieron en blanco y negro en pleno 2018.
    El primer plano muestra agua sobre un piso.
    Mi actriz principal era maestra, no actriz.
    Mi director recordó en mí su propia infancia.
    Una escena en el mar deja a todos sin aire.
    Se habla español y también mixteco.
    Cuento la vida de Cleo, una empleada doméstica.
    Le di a México su primer Óscar a la mejor película extranjera.
    Me dirigió Alfonso Cuarón.
    Tengo el nombre de una capital europea, pero soy un barrio de México.`),
  card('relatos-salvajes', 'Relatos salvajes', 'Relatos Selvagens', [], `
    Empiezo con unos pasajeros que descubren que todos conocen a la misma persona.
    Los hermanos Almodóvar me ayudaron a nacer.
    En una de mis partes, dos hombres pelean en una carretera vacía.
    En otra, un plato de papas lleva veneno.
    Mi última historia es una boda desastrosa.
    Un ingeniero pierde la paciencia con la grúa que se lleva su carro.
    Soy una comedia muy negra.
    Tengo seis historias de gente que explota.
    Me dirigió Damián Szifron, con Ricardo Darín.
    Soy la película argentina sobre la venganza y la furia.`),
  card('el-secreto-de-sus-ojos', 'El secreto de sus ojos', 'O Segredo dos Seus Olhos', [], `
    A una vieja máquina de escribir le falta la letra A.
    "Temo" se convierte en otra cosa con una sola letra más.
    Tengo una persecución en un estadio sin cortes visibles.
    Un hombre puede cambiar todo, menos de pasión.
    Mi protagonista jubilado quiere escribir una novela.
    El caso se cerró, pero él nunca lo olvidó.
    Investigo un crimen de los años setenta en Buenos Aires.
    Hollywood hizo una copia con Julia Roberts.
    Ricardo Darín ama a su jefa y no lo dice.
    Gané el Óscar para la Argentina en 2010.`),
  card('betty-la-fea', 'Yo soy Betty, la fea', 'Betty, a Feia', ['Betty la fea', 'Betty'], `
    Entré en el libro Guinness por mis muchas versiones en el mundo.
    Mi autor se llama Fernando Gaitán.
    La protagonista escribe todo en su diario.
    El "cuartel" es un grupo de secretarias.
    Don Armando grita todo el día.
    Nicolás es el mejor amigo de ella, y también es genio.
    Todo pasa en Ecomoda, una empresa de ropa.
    En Estados Unidos, mi versión tenía a América Ferrera.
    Ella lleva gafas, frenillos y un flequillo terrible.
    Soy la telenovela colombiana más famosa.`),
  card('narcos', 'Narcos', 'Narcos', [], `
    Mi canción de apertura es un bolero de Rodrigo Amarante.
    El actor principal aprendió español para mí.
    Mezclo escenas inventadas con imágenes reales de la televisión.
    El narrador es un agente de la DEA.
    La gente aprendió conmigo las palabras "plata o plomo".
    Después me mudé a México con otro reparto.
    Unos hipopótamos africanos vienen de mi historia real.
    Wagner Moura es mi estrella.
    Pasó mucho en Medellín.
    Cuento la vida de Pablo Escobar.`),
  card('elite', 'Élite', 'Elite', [], `
    Tres becados empiezan mis problemas.
    Cada temporada tiene un misterio nuevo y otra línea de tiempo.
    Muchos de mis actores salían también en otra serie, con un mono rojo.
    Mis personajes van a más fiestas que clases.
    La policía conoce muy bien mi piscina.
    El uniforme es elegante y muy caro.
    El colegio se llama Las Encinas.
    El asesinato de Marina abre la primera temporada.
    Soy una serie española de Netflix.
    Mi título es una palabra para los más ricos y privilegiados.`),
  card('la-sociedad-de-la-nieve', 'La sociedad de la nieve', 'A Sociedade da Neve', [], `
    Mi narrador no llega al final.
    J. A. Bayona me dirigió.
    Muchas escenas se filmaron en Sierra Nevada, en Andalucía.
    Un arriero chileno lanza un papel al otro lado de un río.
    Una pequeña radio trae la peor noticia: ya no los buscan.
    Tomaron la decisión más difícil para no morir de hambre.
    Mis personajes juegan al rugby.
    Todo ocurrió de verdad en 1972.
    Un avión uruguayo cae en los Andes.
    Mi título habla de un grupo de personas y del frío.`),
  card('titanic', 'Titanic', 'Titanic', [], `
    El director bajó al fondo del mar para filmarme.
    Un collar azul vale una fortuna.
    La orquesta toca hasta el último minuto.
    La gente todavía discute si había lugar para dos en una puerta.
    Él gana su pasaje jugando a las cartas.
    Una anciana cuenta la historia.
    Celine Dion canta mi canción.
    Gané once premios Óscar.
    "¡Soy el rey del mundo!", grita Jack.
    Un barco enorme choca con un iceberg.`),
  card('the-lion-king', 'El Rey León', 'O Rei Leão', ['Rey León'], `
    Mi historia se parece mucho a Hamlet.
    Un mono pinta en un árbol y ve el futuro.
    Mis hienas marchan como soldados.
    Hay una estampida que hace llorar a todos.
    Un pájaro azul es el mayordomo.
    Soy también un musical muy famoso de la Gran Vía de Madrid.
    Timón y Pumba comen insectos.
    "Hakuna Matata" es una de mis canciones.
    El tío Scar es el malo.
    Simba tiene que volver a su reino.`),
  card('harry-potter', 'Harry Potter', 'Harry Potter', [], `
    Una editorial tras otra rechazó mi primer libro.
    El mexicano Alfonso Cuarón dirigió mi tercera parte.
    Un sombrero decide tu futuro.
    El tren sale de un andén que no existe.
    Las cartas llegan con lechuzas.
    Un deporte se juega volando.
    Hermione siempre hace la tarea.
    El héroe tiene una cicatriz en la frente.
    Todo pasa en un colegio llamado Hogwarts.
    Soy la historia de un joven mago con gafas.`),
  card('the-godfather', 'El Padrino', 'O Poderoso Chefão', ['Padrino'], `
    El gato de la primera escena era un gato de la calle.
    Un productor de cine encuentra algo horrible en su cama.
    El hijo menor no quería entrar en el negocio.
    "Deja la pistola, toma los cannoli."
    Todo empieza el día de una boda.
    Las naranjas anuncian la muerte.
    Al Pacino es Michael.
    Marlon Brando habla muy bajo.
    "Le haré una oferta que no podrá rechazar."
    Soy la película más famosa sobre la mafia.`),
  card('back-to-the-future', 'Volver al futuro', 'De Volta para o Futuro · na Espanha: Regreso al futuro', ['Regreso al futuro'], `
    Mi primera idea era usar un refrigerador.
    Un rayo cae en el reloj de la torre.
    Una familia desaparece poco a poco de una foto.
    El protagonista inventa el rock sin querer.
    La madre se enamora de quien no debe.
    Biff termina cubierto de estiércol.
    Hay que llegar a 88 millas por hora.
    Mi científico tiene el pelo blanco y loco.
    Un DeLorean es la máquina.
    Marty McFly viaja a 1955.`),
  card('toy-story', 'Toy Story', 'Toy Story', [], `
    Fui la primera película hecha totalmente con computadora.
    Un vecino con aparatos en los dientes es el terror.
    Tres marcianos verdes adoran una garra.
    Uno de mis héroes no sabe lo que es en realidad.
    En una de mis partes, a él lo ponen en modo español y baila flamenco.
    El dueño escribe su nombre debajo de sus pies.
    El señor Cara de Papa siempre se queja.
    "¡Al infinito y más allá!"
    Woody es un vaquero y Buzz, un astronauta.
    Los juguetes viven cuando nadie los ve.`),
  card('frozen', 'Frozen', 'Frozen', [], `
    Me basé en un cuento de Andersen.
    El príncipe perfecto no era tan perfecto.
    Unos trolls dan consejos de amor.
    Un reno come zanahorias con su dueño.
    En Hispanoamérica, mi gran canción se llama "Libre soy"; en España, "Suéltalo".
    Los padres ya no la aguantan.
    El amor que salva es entre hermanas.
    Olaf sueña con el verano.
    Anna busca a Elsa en la montaña.
    La reina convierte todo en hielo.`),
  card('the-simpsons', 'Los Simpson', 'Os Simpsons', ['Los Simpsons'], `
    En Latinoamérica, el padre se llama Homero; en España, Homer.
    Dicen que adiviné el futuro muchas veces.
    Un niño escribe castigos en la pizarra.
    Nadie cumple años en mi casa desde 1989.
    El bar de Moe recibe bromas por teléfono.
    Un payaso malhumorado tiene un programa.
    La hija toca el saxofón.
    La madre tiene el pelo azul y muy alto.
    Vivimos en Springfield.
    Somos una familia de color amarillo.`),
  card('game-of-thrones', 'Juego de tronos', 'Game of Thrones', ['Game of Thrones'], `
    Sevilla, Girona y Peñíscola aparecen en mí.
    Mi final hizo enojar a medio mundo.
    Un vaso de café se quedó por error en una escena.
    La boda más terrible de la televisión es roja.
    Un cuervo tiene tres ojos.
    Tyrion bebe y sabe cosas.
    El invierno tarda años en llegar.
    Hay un muro enorme de hielo.
    Daenerys es la madre de los dragones.
    Todos quieren sentarse en una silla de espadas.`),
  card('forrest-gump', 'Forrest Gump', 'Forrest Gump', ['Forrest'], `
    Una pluma vuela al principio y al final.
    Una estrella de rock aprende a bailar gracias a un niño.
    El teniente Dan pierde las piernas.
    Bubba habla de camarones todo el tiempo.
    El protagonista saluda a tres presidentes.
    Cruza el país corriendo, con barba larga.
    Juega al ping-pong en China.
    Jenny le grita que corra.
    Tom Hanks cuenta su vida en un banco.
    "La vida es como una caja de chocolates."`),
  card('home-alone', 'Mi pobre angelito', 'Esqueceram de Mim · na Espanha: Solo en casa', ['Solo en casa'], `
    En España tengo un título muy diferente.
    Una pizza de queso empieza la pelea.
    Una tarántula camina por una cara.
    El vecino de la pala da miedo, pero es bueno.
    Una madre viaja con músicos de polka.
    La familia ya está en el avión cuando se da cuenta.
    Un niño se pone loción y grita.
    Todos me ven en diciembre.
    Kevin llena la casa de trampas.
    Dos ladrones no pueden con un niño de ocho años.`),
  card('the-matrix', 'Matrix', 'Matrix', ['La Matrix', 'The Matrix'], `
    El código verde de mi pantalla viene de recetas de sushi.
    Un gato negro pasa dos veces.
    Una cuchara no existe.
    Un señor de traje se multiplica.
    Todos llevan ropa negra y gafas de sol.
    Un teléfono fijo es la salida.
    El héroe esquiva balas en cámara lenta.
    Morfeo ofrece una pastilla roja y una azul.
    Keanu Reeves es Neo.
    El mundo es una simulación de las máquinas.`),
  card('jaws', 'Tiburón', 'Tubarão', [], `
    Mi monstruo mecánico no funcionaba, y por eso casi no se ve.
    El alcalde no quiere cerrar nada.
    Steven Spielberg me dirigió muy joven.
    "Vas a necesitar un barco más grande."
    Todo pasa en un pueblo de veraneo.
    Un pescador viejo pide mucho dinero.
    Dos notas de música bastan para dar miedo.
    Una aleta sale del agua.
    Después de verme, mucha gente no quiso nadar.
    Mi título es un pez con muchos dientes.`),
  card('et', 'E.T., el extraterrestre', 'E.T., o Extraterrestre', ['E.T.', 'ET el extraterrestre', 'El extraterrestre', 'ET'], `
    Unos dulces en el suelo son el camino.
    Un armario lleno de peluches es el escondite.
    En la clase de ciencias, las ranas escapan.
    Una niña de siete años, Drew Barrymore, grita muy fuerte.
    La noche de Halloween es perfecta para salir sin problema.
    Su planta muere y revive con él.
    Su dedo se ilumina.
    Una bicicleta pasa delante de la luna.
    Elliott tiene un amigo de otro planeta.
    "Mi casa... teléfono."`),
  card('shrek', 'Shrek', 'Shrek', [], `
    Me burlo de los cuentos de hadas.
    En Latinoamérica, un comediante mexicano hizo mi asno inolvidable.
    Un muñeco de galleta no quiere hablar.
    Lord Farquaad es muy bajito.
    Las cebollas tienen capas, y mi héroe también.
    Un gato con botas llega en la segunda parte.
    La dragona se enamora de un burro.
    Fiona tiene un secreto por la noche.
    El protagonista quiere paz en su pantano.
    Soy la historia de un ogro verde.`),
  card('finding-nemo', 'Buscando a Nemo', 'Procurando Nemo', ['Nemo'], `
    Todo empieza con una barracuda y muchos huevos.
    Unas gaviotas solo saben decir "mío".
    Tres tiburones intentan no comer peces.
    El dentista tiene una pecera.
    Las tortugas viajan por una corriente rápida.
    Una dirección de Sídney se repite cien veces.
    Una aleta es más pequeña que la otra.
    Dory lo olvida todo y habla "balleno".
    Un padre cruza el océano por su hijo.
    Mis héroes son peces payaso.`),
  card('the-wizard-of-oz', 'El mago de Oz', 'O Mágico de Oz', ['Mago de Oz'], `
    Empiezo en sepia y, de pronto, hay color.
    Los zapatos eran de plata en el libro.
    Un tornado se lleva una casa.
    Un poco de agua es suficiente para la mala.
    El poderoso está detrás de una cortina.
    Hay monos que vuelan.
    Mi canción habla de lo que hay más allá del arcoíris.
    Un león busca valor.
    El camino es de ladrillos amarillos.
    Dorothy y Toto quieren volver a Kansas.`),
  card('star-wars', 'La guerra de las galaxias', 'Guerra nas Estrelas (Star Wars)', ['Star Wars', 'Guerra de las galaxias'], `
    Empecé por el episodio cuatro.
    La Plaza de España de Sevilla aparece en una de mis partes.
    Mis fans celebran el 4 de mayo.
    Un oso alto habla con gruñidos.
    Un robot habla solo con pitidos.
    Una princesa lleva dos moños.
    El maestro más sabio es pequeño y verde.
    Las espadas son de luz.
    "Yo soy tu padre."
    "Que la Fuerza te acompañe."`),
  card('jurassic-park', 'Parque Jurásico', 'Jurassic Park', ['Jurassic Park'], `
    Todo empieza con un mosquito en una piedra de ámbar.
    El agua de un vaso tiembla.
    Un abogado se esconde en el baño, mala idea.
    Mi historia ocurre en una isla cerca de Costa Rica.
    El dueño repite que no ahorró en gastos.
    Dos niños se esconden en una cocina.
    El empleado que roba usa un frasco de espuma de afeitar.
    "La vida se abre camino."
    Un T. rex rompe la cerca.
    Los científicos traen de vuelta a los dinosaurios.`),
])
