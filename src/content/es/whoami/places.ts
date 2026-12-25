import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Lugares do mundo hispânico: famous places of Spain and of the Spanish-speaking
// countries of the Americas (in the English course this deck is about the USA).

export const PLACES = cards('places', [
  card('machu-picchu', 'Machu Picchu', 'Machu Picchu, Peru', ['Machu Pichu'], `
    Mi nombre quiere decir "montaña vieja".
    Hiram Bingham me mostró al mundo en 1911.
    Una piedra mía, el Intihuatana, seguía el camino del sol.
    Las llamas caminan entre mis terrazas.
    Los españoles nunca me encontraron.
    Mis piedras encajan sin cemento.
    Algunos llegan a mí caminando cuatro días.
    El tren te deja abajo, en Aguas Calientes.
    Estoy en los Andes, cerca de Cusco.
    Soy la ciudad inca más famosa del Perú.`),
  card('salar-de-uyuni', 'Salar de Uyuni', 'Salar de Uyuni, Bolívia', ['Uyuni', 'Salar'], `
    Antes fui un lago prehistórico.
    Debajo de mí hay una enorme reserva de litio.
    En mi centro hay una isla llena de cactus gigantes.
    Aquí cerca duermen viejos trenes oxidados.
    Hay hoteles hechos con el mismo material que mi suelo.
    La gente hace fotos divertidas porque no se ve la distancia.
    Cuando llueve, soy el espejo más grande del mundo.
    Estoy a más de 3.600 metros de altura.
    Soy blanco y plano hasta el horizonte.
    Soy un desierto de sal en Bolivia.`),
  card('cataratas-del-iguazu', 'Cataratas del Iguazú', 'Cataratas do Iguaçu', ['Iguazú', 'Cataratas de Iguazú'], `
    Mi nombre viene del guaraní y quiere decir "agua grande".
    Una leyenda habla de una serpiente celosa llamada Boi.
    Los coatíes te roban la comida a mi lado.
    Una primera dama dijo "pobre Niágara" al verme.
    Tengo unos 275 saltos.
    Una lancha te moja de verdad.
    Siempre hay un arcoíris encima de mí.
    Mi parte más impresionante es la Garganta del Diablo.
    Dos países me comparten, y cada uno dice que su lado es mejor.
    Estoy entre la Argentina y Brasil.`),
  card('islas-galapagos', 'Islas Galápagos', 'Ilhas Galápagos, Equador', ['Galápagos'], `
    Los piratas me usaban como despensa.
    El Solitario George murió aquí en 2012, el último de su especie.
    Un pájaro de patas azules baila para enamorar.
    Mis iguanas saben nadar.
    Hay pingüinos casi en la línea del ecuador.
    Un joven inglés me visitó en 1835 y cambió la ciencia.
    Los animales no le tienen miedo a la gente.
    Estoy a unos mil kilómetros de la costa, en el Pacífico.
    Darwin pensó en la evolución después de verme.
    Soy un archipiélago de Ecuador con tortugas gigantes.`),
  card('desierto-de-atacama', 'Desierto de Atacama', 'Deserto do Atacama, Chile', ['Atacama'], `
    La NASA me usa para probar sus robots.
    Una mano gigante de cemento sale de mi arena.
    Tengo momias más antiguas que las de Egipto.
    Algunos años me lleno de flores, y todos se sorprenden.
    Desde mí, los telescopios miran muy lejos.
    Uno de mis valles se llama "de la Luna".
    San Pedro es el pueblo de los turistas.
    Tengo géiseres y lagunas de colores.
    En algunas de mis partes casi nunca llueve.
    Soy el lugar más seco de Chile.`),
  card('isla-de-pascua', 'Isla de Pascua', 'Ilha de Páscoa, Chile', ['Rapa Nui'], `
    Unos holandeses me vieron un domingo especial de 1722.
    Mi vecino habitado más cercano está a unos dos mil kilómetros.
    Los hombres nadaban hasta un islote para buscar un huevo.
    Mi lengua es de origen polinesio.
    Nadie sabe con seguridad cómo movieron las piedras.
    Estoy en medio del Pacífico, pero soy parte de Chile.
    Mi volcán Rano Raraku era una cantera.
    Tengo casi novecientas estatuas.
    Los moáis miran hacia adentro, casi todos.
    Mi nombre español es el de una fiesta con huevos de chocolate.`),
  card('torres-del-paine', 'Torres del Paine', 'Torres del Paine, Chile', ['Torres del Paine Parque Nacional', 'Parque Torres del Paine'], `
    El viento aquí puede tirarte al suelo.
    Una parte de mi nombre significa "azul" en la lengua de los tehuelches.
    Los caminantes hacen en mí la ruta "W".
    El puma caza guanacos en mis campos.
    Mis cuernos son negros por arriba y claros por abajo.
    El lago Grey tiene pedazos de hielo flotando.
    Puerto Natales es la ciudad más cercana.
    Al amanecer, mis tres agujas de granito se ponen rojas.
    Soy un parque nacional de la Patagonia.
    Estoy en el sur de Chile.`),
  card('glaciar-perito-moreno', 'Glaciar Perito Moreno', 'Geleira Perito Moreno, Argentina', ['Perito Moreno'], `
    Llevo el nombre de un explorador que nunca me vio.
    Cada tantos años se rompe un puente mío, y todos vienen a mirar.
    Hago un ruido como de trueno.
    Los turistas caminan sobre mí con puntas en los zapatos.
    Después de la caminata, te dan whisky con un trozo de mí.
    Me miras desde unas pasarelas, frente al lago Argentino.
    El Calafate es mi ciudad más cercana.
    Avanzo un par de metros por día.
    Soy azul y blanco, y muy frío.
    Soy una pared enorme de hielo en la Patagonia argentina.`),
  card('ushuaia', 'Ushuaia', 'Ushuaia, Argentina', [], `
    Mis primeros habitantes eran los yámanas, que iban casi desnudos.
    Los presos construyeron buena parte de mí.
    El tren turístico que sale de aquí llevaba a los presos a cortar leña.
    En junio, el sol sale casi a las diez de la mañana.
    La centolla es el plato que todos piden.
    Un faro rojo y blanco sale en todas mis fotos.
    El canal Beagle pasa frente a mí.
    Los cruceros a la Antártida salen de mi puerto.
    Estoy en Tierra del Fuego.
    Me llaman la ciudad del fin del mundo.`),
  card('caminito', 'Caminito', 'Caminito, em Buenos Aires', ['El Caminito'], `
    Antes pasaba por aquí un tren.
    Un pintor, Quinquela Martín, me salvó del olvido.
    Llevo el nombre de un tango de 1926.
    Mido poco más de cien metros.
    Los inmigrantes de Génova vivían cerca de mí.
    Mis casas se pintaban con lo que sobraba de los barcos.
    Estatuas de Maradona te saludan desde los balcones.
    Hay parejas que bailan para los turistas.
    El estadio de Boca Juniors está a pocas cuadras.
    Soy la calle de colores más famosa de Buenos Aires.`),
  card('lago-titicaca', 'Lago Titicaca', 'Lago Titicaca, Peru e Bolívia', ['Titicaca'], `
    Según la leyenda, el primer inca salió de mis aguas.
    Tengo una rana gigante que no vive en ningún otro lugar.
    Un país sin mar tiene su marina en mí.
    Los hombres de Taquile tejen gorros en mis orillas.
    Los uros viven en islas que flotan.
    Mis barcos tradicionales son de totora, una planta.
    Copacabana, la original, está a mi lado.
    Estoy a más de 3.800 metros de altura.
    Soy agua dulce, enorme y muy fría.
    Estoy entre el Perú y Bolivia.`),
  card('lineas-de-nazca', 'Líneas de Nazca', 'Linhas de Nazca, Peru', ['Nazca'], `
    Una matemática alemana, María Reiche, me barrió con una escoba.
    Tengo más de 1.500 años.
    Una carretera corta la cola de mi lagarto.
    Algunos creen que soy una pista para extraterrestres.
    El viento casi no me toca, y por eso sigo aquí.
    Desde el suelo no se entiende nada.
    Tengo un mono, una araña y un colibrí.
    La gente me ve desde una avioneta pequeña.
    Soy un grupo de dibujos enormes en el desierto.
    Estoy en el sur del Perú.`),
  card('salto-angel', 'Salto Ángel', 'Salto Ángel, Venezuela', ['Kerepakupai Vená', 'Churún Merú'], `
    Un piloto estadounidense me vio desde el aire en los años treinta.
    La película Up se inspiró en mi paisaje.
    El pueblo pemón me conocía desde siempre.
    Nadie llega a mí por carretera.
    Caigo de una montaña con la cima plana.
    Antes de tocar el suelo, me convierto en niebla.
    Hay que viajar en canoa por el río para verme.
    Estoy en el parque Canaima.
    Mido casi un kilómetro de altura.
    Soy la cascada más alta del mundo y estoy en Venezuela.`),
  card('cartagena-de-indias', 'Cartagena de Indias', 'Cartagena das Índias, Colômbia', ['Cartagena'], `
    Tengo una hermana con el mismo nombre en Murcia.
    Blas de Lezo me defendió con una sola pierna, un ojo y un brazo.
    San Pedro Claver ayudó aquí a los esclavos.
    García Márquez tenía una casa junto a mi muralla.
    Los piratas querían mi oro.
    Las palenqueras venden fruta con vestidos de colores.
    En mis balcones hay flores por todas partes.
    El castillo de San Felipe me protege.
    Tengo playas, calor y calles coloniales.
    Soy la ciudad amurallada del Caribe colombiano.`),
  card('canal-de-panama', 'Canal de Panamá', 'Canal do Panamá', ['El canal'], `
    Los franceses lo intentaron primero, y fracasaron.
    Los mosquitos mataron a miles de mis trabajadores.
    Un hombre pagó 36 centavos por cruzarme a nado.
    Un lago artificial, el Gatún, me da agua.
    Las compuertas me abren y me cierran.
    Estados Unidos me controló hasta el final de 1999.
    Subo y bajo barcos como un ascensor.
    Miraflores es el mejor lugar para mirarme.
    Gracias a mí, nadie tiene que dar la vuelta a Sudamérica.
    Uno el Atlántico con el Pacífico.`),
  card('chichen-itza', 'Chichén Itzá', 'Chichén Itzá, México', ['Chichen Itza'], `
    Mi nombre habla de la boca de un pozo.
    Si aplaudes frente a mí, el eco parece un pájaro.
    Aquí un juego de pelota podía terminar muy mal.
    Dos veces al año, una serpiente de sombra baja por una escalera.
    Mi edificio principal tiene 365 escalones.
    Un observatorio con forma de caracol miraba a Venus.
    Lanzaban ofrendas a mi cenote sagrado.
    Muchos me visitan en un día desde Cancún.
    Fui una gran ciudad maya.
    Mi pirámide es la más famosa de Yucatán.`),
  card('teotihuacan', 'Teotihuacán', 'Teotihuacán, México', [], `
    Cuando los aztecas me encontraron, yo ya estaba vacía.
    Mi nombre significa "donde los hombres se vuelven dioses".
    Nadie sabe quién me construyó exactamente.
    Hace 1.500 años, yo era una de las ciudades más grandes del mundo.
    Los globos vuelan sobre mí al amanecer.
    Una serpiente con plumas adorna uno de mis templos.
    Mi calle principal es la Calzada de los Muertos.
    Estoy a una hora de la Ciudad de México.
    Tengo un edificio para la Luna.
    Mi Pirámide del Sol es enorme.`),
  card('cancun', 'Cancún', 'Cancún, México', [], `
    En 1970 yo era casi solo arena y tres personas.
    Unos banqueros eligieron mi lugar con estudios y mapas.
    Mi zona hotelera tiene forma de número siete.
    Debajo de mis aguas hay un museo de estatuas.
    En marzo, los estudiantes de Estados Unidos me vuelven loca.
    Isla Mujeres está frente a mí.
    Los huracanes me visitan a veces.
    Muchas parejas pasan aquí la luna de miel.
    Mi mar es turquesa, y mis hoteles tienen todo incluido.
    Soy la playa más famosa del Caribe mexicano.`),
  card('tikal', 'Tikal', 'Tikal, Guatemala', [], `
    Aparezco unos segundos en la primera Guerra de las galaxias.
    Los monos aulladores son mi despertador.
    Mi Gran Jaguar no es un animal, sino un templo.
    Desde arriba solo se ven copas de árboles y puntas de piedra.
    Mi gente se fue hace más de mil años.
    Los turistas suben de noche para ver salir el sol.
    La ciudad de Flores es la base para visitarme.
    La selva me escondió durante siglos.
    Estoy en el Petén.
    Soy la ciudad maya más famosa de Guatemala.`),
  card('la-habana-vieja', 'La Habana Vieja', 'Havana Velha, Cuba', ['Habana Vieja', 'La Habana'], `
    A las nueve de la noche, un cañonazo cerraba mis puertas.
    Hemingway bebía mojitos en La Bodeguita del Medio.
    Mi catedral tiene dos torres que no son iguales.
    Un castillo, El Morro, cuida la entrada de mi bahía.
    La gente se sienta de noche en el Malecón, cerca de mí.
    Los convertibles de los años cincuenta pasean turistas.
    Mis edificios son hermosos, aunque a muchos se les cae la pintura.
    En cada esquina alguien toca un son.
    Estoy llena de plazas coloniales.
    Soy el barrio antiguo de la capital de Cuba.`),
  card('volcan-arenal', 'Volcán Arenal', 'Vulcão Arenal, Costa Rica', ['Arenal'], `
    En 1968 desperté después de siglos y destruí tres pueblos.
    La gente creía que yo era solo un cerro.
    Desde 2010 estoy bastante tranquilo.
    Tengo a mi lado un lago hecho por el hombre.
    Las nubes me esconden muchos días.
    Los perezosos duermen en los árboles cerca de mí.
    Gracias a mí hay aguas termales para bañarse.
    La Fortuna es el pueblo de los turistas.
    Tengo forma de cono perfecto.
    Soy la montaña de fuego más famosa de Costa Rica.`),
  card('punta-del-este', 'Punta del Este', 'Punta del Este, Uruguai', ['Punta'], `
    Los lobos marinos duermen en mi puerto.
    Casapueblo, una casa blanca y curva, mira la puesta del sol a pocos kilómetros.
    Tengo un puente con forma de ola.
    En 1967, los presidentes de América se reunieron aquí.
    De un lado soy río; del otro, océano.
    En julio casi no hay nadie en mis edificios.
    En enero, todo cuesta el doble.
    Los argentinos y los brasileños ricos veranean en mí.
    Unos dedos gigantes salen de mi arena.
    Soy la playa más elegante del Uruguay.`),
  card('catedral-de-sal', 'Catedral de Sal', 'Catedral de Sal de Zipaquirá, Colômbia', ['Catedral de Sal de Zipaquirá', 'Zipaquirá'], `
    Los muiscas ya trabajaban en mi montaña.
    Los mineros rezaban aquí antes de empezar el día.
    Mis paredes se pueden probar con la lengua.
    Tengo catorce estaciones antes de la nave principal.
    La luz azul me hace parecer un sueño.
    No tengo ventanas ni campanario al sol.
    Estoy a unos 180 metros bajo tierra.
    Se llega en un día desde Bogotá.
    Mi cruz enorme está cortada en la roca.
    Soy una iglesia dentro de una mina colombiana.`),
  card('sagrada-familia', 'Sagrada Familia', 'Sagrada Família, Barcelona', ['La Sagrada Familia', 'Basílica de la Sagrada Familia'], `
    Mi primer arquitecto me dejó después de un año.
    Un cuadrado mágico en mi pared siempre suma 33.
    Mis columnas parecen árboles.
    Mi autor murió atropellado por un tranvía y descansa dentro de mí.
    Estuve más de un siglo sin permiso de construcción.
    Me pagan los visitantes con sus entradas.
    La luz de mis ventanas cambia de color con las horas.
    Empezaron a construirme en 1882.
    Soy la obra más famosa de Gaudí.
    Soy la iglesia más visitada de Barcelona.`),
  card('alhambra', 'Alhambra', 'Alhambra, Granada', ['La Alhambra'], `
    Mi nombre árabe quiere decir "la roja".
    Washington Irving durmió aquí y escribió mis cuentos.
    Boabdil lloró al dejarme en 1492.
    Doce leones sostienen una de mis fuentes.
    El agua suena en todos mis patios.
    Mis paredes están llenas de poemas.
    El Generalife es mi jardín.
    Hay que comprar la entrada con semanas de anticipación.
    Detrás de mí se ve la nieve de Sierra Nevada.
    Soy el palacio árabe de Granada.`),
  card('museo-del-prado', 'Museo del Prado', 'Museu do Prado, Madri', ['El Prado', 'Prado'], `
    En la guerra, mis tesoros viajaron en camiones hasta Suiza.
    Una hermana gemela de la Mona Lisa vive aquí.
    El Jardín de las delicias siempre tiene gente delante.
    Abrí en 1819.
    No te dejan sacar fotos en mis salas.
    Dos horas al día, la entrada es gratis.
    Goya tiene en mí sus pinturas negras.
    Picasso fue mi director, aunque casi no vino.
    Las meninas, de Velázquez, es mi estrella.
    Soy el museo de arte más importante de Madrid.`),
  card('camino-de-santiago', 'Camino de Santiago', 'Caminho de Santiago', ['El Camino de Santiago', 'El Camino'], `
    Paulo Coelho escribió sobre mí su primer libro famoso.
    Una vieira, la concha, es mi símbolo.
    Una flecha amarilla te dice por dónde ir.
    Necesitas una credencial con sellos.
    Duermes en albergues con gente que ronca.
    Las ampollas en los pies son mi recuerdo más común.
    Los desconocidos se saludan como amigos cuando pasan por mí.
    La versión francesa tiene casi 800 kilómetros.
    Termino en una catedral de Galicia.
    Miles de peregrinos me hacen a pie.`),
  card('acueducto-de-segovia', 'Acueducto de Segovia', 'Aqueduto de Segóvia', ['Acueducto', 'El acueducto'], `
    Dicen que el diablo me hizo en una noche, pero le faltó una piedra.
    Tengo casi dos mil años.
    No hay cemento entre mis bloques de granito.
    Trabajé hasta hace pocas generaciones.
    A mis pies, los restaurantes sirven cochinillo.
    Antes los carros pasaban por debajo de mí.
    Mi punto más alto mide unos 28 metros.
    Tengo más de 160 arcos.
    Los romanos me construyeron para llevar agua.
    Estoy en una ciudad de Castilla, a una hora de Madrid.`),
  card('mezquita-de-cordoba', 'Mezquita de Córdoba', 'Mesquita de Córdoba', ['Mezquita-Catedral de Córdoba', 'Mezquita', 'La Mezquita', 'Mezquita Catedral'], `
    Antes de mí, en este lugar había una iglesia de los visigodos.
    El rey Carlos V se arrepintió de lo que me hicieron por dentro.
    Tengo más de 850 columnas, y muchas son de otros edificios.
    Me ampliaron varias veces durante dos siglos.
    Mi patio huele a naranjos.
    Un puente romano está a pocos pasos.
    Mis arcos dobles son rojos y blancos.
    Tengo una catedral en el medio.
    El río Guadalquivir pasa a mi lado.
    Soy un templo musulmán de Andalucía convertido en cristiano.`),
  card('museo-guggenheim', 'Museo Guggenheim', 'Museu Guggenheim, Bilbao', ['Guggenheim', 'Museo Guggenheim Bilbao', 'Guggenheim de Bilbao'], `
    Una araña gigante llamada Maman cuida mi entrada.
    Cambié tanto a mi ciudad que ese "efecto" lleva su nombre.
    Abrí en 1997, donde había un puerto viejo.
    James Bond salta por una ventana cerca de mí.
    Mi hermano mayor está en Nueva York.
    Frank Gehry me dibujó.
    Parezco un barco o un pez.
    Mi piel es de titanio.
    Un perro enorme hecho de flores, Puppy, vive en mi puerta.
    Soy el museo de arte moderno de Bilbao.`),
])
