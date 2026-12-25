import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Profissões. The masculine and the feminine names both count, and so do the names
// of other countries (mesero, camarero, mozo).

export const JOBS = cards('jobs', [
  card('doctor', 'Médico', 'médico, médica', ['Médica', 'Doctor', 'Doctora'], `
    Mi letra tiene fama de ser imposible de leer.
    Hago un juramento con el nombre de un griego.
    Estudio seis años o más, y después sigo estudiando.
    A veces hago guardias de 24 horas.
    Te pido que saques la lengua.
    Escucho tu corazón con un aparato frío.
    Llevo una bata blanca.
    Te doy una receta, pero no de cocina.
    Trabajo en un hospital o en un consultorio.
    Curo a los enfermos.`),
  card('nurse', 'Enfermero', 'enfermeiro, enfermeira', ['Enfermera'], `
    Florence Nightingale es la figura más famosa de mi oficio.
    Paso más tiempo contigo que nadie en el hospital.
    Trabajo también de noche y en Navidad.
    Camino muchos kilómetros por los pasillos.
    Te tomo la presión y la temperatura.
    Cambio vendas y limpio heridas.
    Te digo "no va a doler", y duele un poquito.
    Los niños me tienen miedo por las agujas.
    Te pongo las inyecciones.
    Trabajo junto al médico y cuido a los pacientes.`),
  card('teacher', 'Maestro', 'professor, professora · na Espanha: profesor', ['Maestra', 'Profesor', 'Profesora', 'Profe', 'Docente'], `
    Gabriela Mistral hacía mi trabajo antes de ganar el Nobel.
    Me llevo trabajo a casa casi todas las noches.
    Mis manos terminan el día con polvo blanco.
    Tengo ojos en la espalda, dicen ellos.
    Repito lo mismo muchas veces, con paciencia.
    Uso mucho el color rojo.
    A veces hablo con los padres.
    Tengo vacaciones en verano.
    Pongo tareas y corrijo exámenes.
    Enseño a los alumnos en la escuela.`),
  card('firefighter', 'Bombero', 'bombeiro, bombeira', ['Bombera', 'Bomberos'], `
    En Chile hago mi trabajo sin recibir un sueldo.
    A veces bajo por un tubo de metal.
    Salvo gatos que no saben bajar del árbol.
    Duermo en el trabajo, con la ropa lista.
    También ayudo en los accidentes de tráfico.
    Mi traje pesa más de veinte kilos con el equipo.
    Entro cuando todos salen corriendo.
    Uso una escalera muy larga y una manguera.
    Mi camión es rojo y tiene sirena.
    Apago incendios.`),
  card('police-officer', 'Policía', 'policial', ['Agente de policía', 'Agente', 'Oficial de policía'], `
    Mi nombre es igual para un hombre, una mujer y toda la institución.
    En las películas, como donas dentro del carro.
    Algunos compañeros míos tienen cuatro patas.
    Llevo una placa con un número.
    Hago preguntas y escribo todo.
    A veces dirijo el tráfico con un silbato.
    Llevo uniforme, y muchas veces un arma.
    Si manejas muy rápido, te paro.
    Tengo esposas, pero no son mis mujeres.
    Detengo a los ladrones.`),
  card('pilot', 'Piloto', 'piloto', ['Aviador', 'Aviadora', 'Piloto de avión'], `
    El autor de El Principito tenía mi profesión.
    Mi oficina tiene la mejor vista del mundo.
    Digo "alfa, bravo, charlie" por la radio.
    Mi compañero y yo no podemos comer el mismo plato.
    Duermo muchas noches en hoteles de otros países.
    Las tormentas me preocupan mucho.
    Hablo contigo por un altavoz, pero casi nunca me ves.
    Trabajo en una cabina llena de botones.
    Los pasajeros a veces aplauden cuando llego a tierra.
    Manejo un avión.`),
  card('chef', 'Cocinero', 'cozinheiro, cozinheira', ['Cocinera', 'Chef'], `
    Ferran Adrià es uno de los más famosos de mi oficio.
    Trabajo cuando los demás se divierten.
    Mis cuchillos son míos, y nadie los toca.
    Paso el día de pie y con mucho calor.
    Hoy tengo mis propios programas de televisión.
    Una estrella puede cambiar mi vida.
    Pruebo todo con una cuchara.
    Me enojo si devuelves el plato.
    Llevo un gorro blanco y alto.
    Preparo la comida en un restaurante.`),
  card('dentist', 'Dentista', 'dentista', ['Odontólogo', 'Odontóloga'], `
    Me haces una pregunta, pero no puedes hablar cuando te respondo.
    Los niños prefieren no conocerme.
    Mi sala de espera huele de una forma especial.
    Trabajo sentado, mirando hacia abajo.
    Tu silla se mueve; la mía, menos.
    Uso un espejo muy pequeño.
    Te digo que comas menos dulces.
    El ruido de mi máquina da miedo.
    "Abra la boca", te digo.
    Cuido tus dientes.`),
  card('lawyer', 'Abogado', 'advogado, advogada', ['Abogada'], `
    Atticus Finch, el de la novela, tenía mi profesión.
    Leo la letra pequeña que tú nunca lees.
    Hay muchos chistes malos sobre mí.
    Nelson Mandela y Fidel Castro estudiaron para ser como yo.
    Cobro por hora, y las horas pasan rápido.
    Guardo los secretos de mis clientes.
    Llevo traje y muchos papeles.
    Me llamas si quieres divorciarte.
    Digo "¡protesto!" en las películas.
    Te defiendo delante del juez.`),
  card('farmer', 'Agricultor', 'agricultor, agricultora', ['Agricultora', 'Campesino', 'Campesina', 'Granjero', 'Granjera'], `
    Miro el cielo antes de decidir qué hago hoy.
    No tengo fines de semana.
    Una noche de hielo puede arruinarme el año.
    Me levanto antes que el sol.
    Tengo las manos duras y la piel tostada.
    San Isidro es mi santo en España.
    Manejo un tractor.
    Vivo lejos de la ciudad.
    Siembro en una estación y recojo en otra.
    Trabajo la tierra para que tú comas.`),
  card('plumber', 'Plomero', 'encanador, encanadora · na Espanha: fontanero; no Peru: gasfitero', ['Plomera', 'Fontanero', 'Fontanera', 'Gasfitero', 'Gásfiter'], `
    El héroe de Nintendo, con bigote y gorra roja, tiene mi oficio.
    Mi nombre latinoamericano viene de un metal pesado.
    Me llamas los domingos, y con urgencia.
    Nunca llego a la hora que dije.
    Trabajo muchas veces acostado debajo de un mueble.
    A veces encuentro un anillo que creías perdido.
    Mi llave no abre puertas.
    Me necesitas si el inodoro no funciona.
    Conozco todos los tubos de tu casa.
    Reparo las fugas de agua.`),
  card('electrician', 'Electricista', 'eletricista', [], `
    Lo primero que hago es bajar una palanca.
    Uso zapatos con suela de goma.
    Rojo, azul, verde: los colores son importantes para mí.
    Un error mío puede hacerte saltar.
    Tengo un destornillador que se ilumina.
    Me subo a escaleras y abro paredes.
    Trabajo a oscuras muchas veces.
    Benjamin Franklin jugaba con lo mismo que yo, y una cometa.
    Pongo enchufes y lámparas.
    Trabajo con cables y con corriente.`),
  card('mechanic', 'Mecánico', 'mecânico, mecânica', ['Mecánica'], `
    Escucho un ruido y ya sé qué pasa.
    Mis uñas casi nunca están limpias.
    Digo "esto le va a salir caro" con cara triste.
    En Fórmula 1, trabajo en dos segundos.
    A veces solo se ven mis piernas.
    Tengo un gato, pero no come.
    Mi traje es azul y está lleno de aceite.
    Me visitas antes de un viaje largo.
    Cambio frenos, filtros y ruedas.
    Reparo carros en un taller.`),
  card('architect', 'Arquitecto', 'arquiteto, arquiteta', ['Arquitecta'], `
    Gaudí y Niemeyer tenían mi profesión.
    Hago ciudades enteras de cartón, muy pequeñas.
    El ingeniero me dice que mi idea es imposible.
    Un cliente cambia de opinión, y yo empiezo otra vez.
    Pienso en la luz, en el viento y en el espacio.
    Visito la obra con un casco.
    Antes trabajaba con regla y lápiz; hoy, con la computadora.
    Mis planos no son de guerra.
    Si quieres una casa a tu gusto, me llamas.
    Diseño edificios.`),
  card('journalist', 'Periodista', 'jornalista', ['Reportero', 'Reportera'], `
    Clark Kent y Tintín hacen mi trabajo.
    García Márquez decía que el mío era el mejor oficio del mundo.
    No digo quién me contó el secreto.
    Escribo contra el reloj.
    A veces voy a la guerra sin ser soldado.
    En México, mi trabajo puede ser muy peligroso.
    Hago preguntas incómodas a los presidentes.
    Llevo una libreta, un micrófono o una cámara.
    Entrevisto a la gente.
    Escribo noticias.`),
  card('pharmacist', 'Farmacéutico', 'farmacêutico, farmacêutica', ['Farmacéutica', 'Boticario', 'Boticaria'], `
    En España, una cruz verde brilla sobre mi puerta.
    Entiendo la letra que nadie entiende.
    Antes preparaba todo yo mismo, con hierbas y polvos.
    Algunas noches mi tienda queda abierta para emergencias.
    Mucha gente me pregunta a mí para no ir a una consulta.
    Tengo miles de cajas pequeñas en cajones.
    Te explico: una cada ocho horas.
    También vendo crema para el sol y pañales.
    Sin receta, algunas cosas no te las doy.
    Vendo medicinas.`),
  card('veterinarian', 'Veterinario', 'veterinário, veterinária', ['Veterinaria'], `
    Mis pacientes nunca me dicen dónde les duele.
    Algunos de ellos me muerden.
    A veces atiendo un parto en medio del campo.
    Mis clientes pagan, pero no son mis pacientes.
    Trabajo también en zoológicos.
    Pongo vacunas contra la rabia.
    Regalo una galleta después de la consulta.
    En mi sala de espera, unos ladran y otros maúllan.
    Me llevas a tu mascota.
    Soy el médico de los animales.`),
  card('carpenter', 'Carpintero', 'marceneiro, carpinteiro', ['Carpintera', 'Ebanista'], `
    Un pájaro que golpea los árboles tiene mi nombre.
    San José tenía mi oficio.
    Geppetto también, y su hijo salió mentiroso.
    Mido dos veces y corto una.
    Mi taller huele muy bien.
    Llevo un lápiz en la oreja.
    El suelo de mi taller está lleno de polvo claro.
    Uso clavos, un martillo y una sierra.
    Hago mesas, puertas y armarios.
    Trabajo la madera.`),
  card('flight-attendant', 'Azafata', 'comissário, comissária de bordo · na América Latina: também auxiliar de vuelo ou sobrecargo', ['Azafato', 'Auxiliar de vuelo', 'Sobrecargo', 'Aeromoza', 'Aeromozo', 'Asistente de vuelo', 'Tripulante de cabina'], `
    Una de mis palabras era, hace siglos, una sirvienta de la reina.
    Desayuno en un país y ceno en otro.
    Hago la misma coreografía varias veces al día.
    Casi nadie me mira cuando explico algo muy importante.
    Sonrío aunque todo se mueva.
    Empujo un carrito por un pasillo estrecho.
    Pregunto: "¿pollo o pasta?".
    Reviso tu cinturón.
    Mi uniforme es elegante.
    Atiendo a los pasajeros en el avión.`),
  card('waiter', 'Mesero', 'garçom, garçonete · na Espanha: camarero; na Argentina: mozo; na Colômbia: mesero', ['Mesera', 'Camarero', 'Camarera', 'Mozo', 'Moza', 'Garzón'], `
    Tengo un nombre distinto en casi cada país.
    Recuerdo diez pedidos sin escribirlos.
    Camino kilómetros sin salir del trabajo.
    En España, mi "ahora mismo" puede ser largo.
    La propina me alegra la noche.
    Llevo tres platos en un solo brazo.
    Te recomiendo el plato del día.
    Todos levantan la mano para llamarme.
    Te traigo la carta y, al final, la cuenta.
    Sirvo las mesas en un restaurante.`),
  card('cashier', 'Cajero', 'caixa (pessoa)', ['Cajera'], `
    Una máquina que da billetes tiene mi mismo nombre.
    Paso el día escuchando "bip, bip".
    Pregunto lo mismo mil veces: "¿bolsa?".
    Si al final falta dinero, tengo un problema.
    Siempre me piden monedas, o me falta cambio.
    Las máquinas de autoservicio me quitan trabajo.
    Delante de mí hay una fila.
    Trabajo en un supermercado o en un banco.
    Te doy el recibo.
    Cobro lo que compras.`),
  card('hairdresser', 'Peluquero', 'cabeleireiro, cabeleireira', ['Peluquera', 'Barbero', 'Barbera', 'Estilista'], `
    Fígaro, el de la ópera de Sevilla, hacía mi trabajo.
    Conozco los secretos de todo el barrio.
    Trabajo detrás de ti y te hablo por un espejo.
    Te digo "solo las puntas", y te vas con menos de lo que querías.
    Los sábados tengo el día lleno.
    Barro el suelo muchas veces al día.
    Te lavo la cabeza con agua tibia.
    Tengo revistas viejas para la espera.
    Uso secador, peine y tijeras.
    Te corto el pelo.`),
  card('photographer', 'Fotógrafo', 'fotógrafo, fotógrafa', ['Fotógrafa'], `
    Robert Capa hizo mi trabajo en la Guerra Civil Española.
    La mejor hora para mí es cuando cae el sol.
    Antes trabajaba en un cuarto oscuro con luz roja.
    Espero horas por un segundo perfecto.
    Voy a todas las bodas, pero no conozco a nadie.
    Casi nunca aparezco en los recuerdos de la fiesta.
    Hoy todos creen que pueden hacer mi trabajo con el celular.
    Te pido que sonrías.
    Llevo varios lentes y un trípode.
    Mi herramienta es la cámara.`),
  card('astronaut', 'Astronauta', 'astronauta', ['Cosmonauta'], `
    Crezco unos centímetros mientras trabajo.
    Bebo agua reciclada, y mejor no preguntar de dónde.
    Veo dieciséis amaneceres en un día.
    Franklin Chang-Díaz, de Costa Rica, lo fue siete veces.
    Duermo atado a la pared.
    Entreno en una piscina enorme.
    Mi traje cuesta millones.
    Neil Armstrong es el más famoso de mi profesión.
    Floto en mi trabajo.
    Viajo al espacio.`),
  card('librarian', 'Bibliotecario', 'bibliotecário, bibliotecária', ['Bibliotecaria'], `
    Jorge Luis Borges tuvo mi trabajo, y se imaginaba el paraíso así.
    Batgirl tiene mi profesión durante el día.
    Uso números para ordenar todas las ideas del mundo.
    Digo "shhh" en las películas.
    Los estudiantes me visitan antes de los exámenes.
    Te presto cosas, pero tienes que devolverlas.
    Si tardas mucho, te pongo una multa.
    Conozco cada estante de memoria.
    Trabajo en un lugar muy silencioso.
    Estoy rodeado de libros que no se venden.`),
  card('judge', 'Juez', 'juiz, juíza', ['Jueza', 'Magistrado', 'Magistrada'], `
    El rey Salomón hizo mi trabajo con un bebé y una espada.
    Todos se levantan cuando entro.
    En el fútbol hay uno en cada línea.
    No puedo tener amigos en el caso.
    Escucho a los dos lados antes de hablar.
    Llevo una toga negra.
    Pido silencio en la sala.
    Mi martillo no sirve para clavos.
    Digo cuántos años pasas en la cárcel.
    Decido si alguien es culpable o inocente.`),
  card('accountant', 'Contador', 'contador, contadora · na Espanha: contable', ['Contadora', 'Contable'], `
    También se llama así el aparato que mide tu consumo de luz.
    Mi peor época del año es la de los impuestos.
    Me gusta cuando los dos lados son iguales.
    Sé exactamente cuánto ganas.
    Un error de un centavo no me deja dormir.
    Vivo entre hojas de Excel.
    Guardo recibos de hace cinco años.
    La calculadora es mi mejor amiga.
    Las empresas no pueden vivir sin mí.
    Llevo las cuentas y los números de un negocio.`),
  card('translator', 'Traductor', 'tradutor, tradutora', ['Traductora', 'Intérprete'], `
    San Jerónimo es mi santo patrono.
    Hay un juego de palabras que me dice traidor, en italiano.
    La Malinche ayudó a Cortés con un trabajo parecido al mío.
    En Toledo hubo una escuela famosa de gente como yo.
    Los chistes y los poemas son mi pesadilla.
    Los falsos amigos me ponen trampas.
    Leo un libro mucho más despacio que tú.
    Una aplicación de Google quiere mi puesto.
    Necesito saber al menos dos idiomas.
    Paso un texto de una lengua a otra.`),
  card('lifeguard', 'Salvavidas', 'salva-vidas · na Espanha: socorrista; na Argentina: guardavidas', ['Socorrista', 'Guardavidas', 'Bañero'], `
    Miro a la gente todo el día, y eso está bien.
    Una serie famosa con Pamela Anderson era sobre mi trabajo.
    En verano trabajo mucho; en invierno, casi nada.
    Me siento en una silla muy alta.
    Tengo un silbato y mucha crema solar.
    Pongo una bandera roja o verde.
    Te grito si vas muy lejos.
    Sé hacer respiración boca a boca.
    Nado muy bien.
    Rescato a la gente en la playa y en la piscina.`),
  card('tour-guide', 'Guía turístico', 'guia de turismo', ['Guía', 'Guía turística', 'Guía de turismo'], `
    Cuento el mismo chiste todos los días, a la misma hora.
    Camino hacia atrás sin caerme.
    Levanto un paraguas de color para que no me pierdan.
    Sé dónde está el baño más cercano.
    A veces trabajo solo por propinas.
    Cuento a mi grupo una y otra vez.
    Hablo varios idiomas.
    Conozco cada fecha y cada rey.
    Te digo dónde sacar la mejor foto.
    Muestro la ciudad a los visitantes.`),
])
