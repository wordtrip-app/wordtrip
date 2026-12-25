import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Comida: dishes of the Spanish-speaking countries and everyday food.

export const FOOD = cards('food', [
  card('paella', 'Paella', 'paella', [], `
    Mi nombre viene de la sartén grande donde me preparan.
    La parte tostada del fondo se llama socarrat.
    Nací cerca de un lago, entre campesinos.
    Me cocinan sin tapa y casi sin mover.
    La receta más antigua lleva pollo, conejo y judías verdes.
    El azafrán me da mi color amarillo.
    Muchas familias me comen los domingos.
    A los turistas les encanta mi versión con mariscos.
    Soy típica de Valencia.
    Soy el plato de arroz más famoso de España.`),
  card('tortilla-espanhola', 'Tortilla de patatas', 'tortilha espanhola de batata', ['Tortilla española', 'Tortilla de papas', 'Tortilla'], `
    La gente discute mucho por mí: ¿con cebolla o sin cebolla?
    Me dan la vuelta con un plato, y ese es el momento difícil.
    Estoy rica caliente, pero también fría al día siguiente.
    En los bares me sirven en trozos pequeños.
    Dentro de un pan, soy un bocadillo muy popular.
    Soy redonda y bastante gruesa.
    Me hacen en una sartén con aceite de oliva.
    En México, una de mis palabras es el nombre de otra comida, de maíz.
    Mis ingredientes principales son huevos y un tubérculo.
    Soy una de las tapas más comunes de España.`),
  card('taco', 'Taco', 'taco', ['Tacos'], `
    En España, mi nombre también quiere decir "palabrota".
    Uno de mis tipos se llama "al pastor" y lleva piña.
    Me venden en la calle hasta muy tarde.
    Para comerme hay que inclinar un poco la cabeza.
    Casi siempre me ponen cilantro y cebolla.
    Nadie me come con cuchillo y tenedor.
    Un poco de limón y de salsa picante me va muy bien.
    Puedo llevar carne, pescado o frijoles.
    Soy una tortilla de maíz doblada con algo rico adentro.
    Soy la comida más famosa de México.`),
  card('arepa', 'Arepa', 'arepa', ['Arepas'], `
    Los pueblos indígenas ya me preparaban antes de Colón.
    Con pollo y aguacate me llaman "reina pepiada".
    Me hacen con las manos, como una bolita que después aplastan.
    Cada mañana, millones de personas me desayunan.
    Dos países vecinos discuten de cuál de ellos soy.
    Puedo ser a la plancha, frita o al horno.
    Me abren por la mitad para ponerme el relleno.
    No llevo trigo: soy de harina de maíz.
    Parezco un pan redondo y plano.
    Soy muy popular en Venezuela y en Colombia.`),
  card('empanada', 'Empanada', 'empanada (parecida com um pastel de forno)', ['Empanadas'], `
    Mis bordes cerrados se llaman "repulgue".
    En Galicia soy grande y me cortan en trozos.
    En Salta me hacen con papa y carne cortada a cuchillo.
    En Chile, la más típica se llama "de pino".
    Puedo tener forma de media luna.
    La gente pide una docena de nosotras para una fiesta.
    Me hacen al horno o frita.
    Por fuera soy masa; por dentro, una sorpresa.
    Mi relleno puede ser de carne, pollo o queso.
    En Brasil, mi prima frita se llama pastel.`),
  card('ceviche', 'Ceviche', 'ceviche', ['Cebiche'], `
    Tengo mi día nacional: el 28 de junio.
    El líquido que dejo en el plato se llama leche de tigre.
    Nadie enciende el fuego para prepararme.
    Me acompañan con camote y granos grandes de maíz.
    Llevo cebolla morada, cilantro y ají.
    Hay que comerme muy fresco, casi siempre al mediodía.
    El jugo de limón cambia mi color y me "cocina".
    Soy un plato frío del mar.
    Mi ingrediente principal es el pescado crudo.
    Soy el plato más famoso del Perú.`),
  card('guacamole', 'Guacamole', 'guacamole', [], `
    Mi nombre viene de la lengua de los aztecas.
    Antes me preparaban en un molcajete, un mortero de piedra.
    Si me dejas al aire, me pongo oscuro.
    El limón me ayuda a no cambiar de color.
    Me ponen cebolla, tomate y cilantro.
    En Estados Unidos me comen muchísimo el día del Super Bowl.
    Soy una salsa, pero bastante espesa.
    Los nachos son mis mejores amigos.
    Soy verde y vengo de México.
    Me hacen con aguacates aplastados.`),
  card('churros', 'Churros', 'churros', ['Churro'], `
    Mi masa solo lleva harina, agua y sal.
    En Madrid me comen después de una noche de fiesta.
    Mi primo más grueso se llama porra.
    Salgo de una máquina en forma de estrella.
    El 1 de enero, muchos españoles me desayunan.
    Me fríen en aceite muy caliente.
    En las ferias me venden en una bolsa de papel.
    Me cubren de azúcar.
    Soy largo y crujiente.
    En España me mojan en chocolate caliente; en Brasil me rellenan.`),
  card('dulce-de-leche', 'Dulce de leche', 'doce de leite', ['Manjar', 'Arequipe', 'Cajeta'], `
    Una leyenda dice que nací por un descuido en la cocina.
    Argentina y Uruguay discuten por mi origen.
    Hay que moverme durante horas para que no me queme.
    Mi color marrón viene del azúcar cocido.
    Hay un helado de mi sabor en todas las heladerías de Buenos Aires.
    Los turistas me llevan en frascos en la maleta.
    Me ponen dentro de los panqueques y de las tortas.
    Muchos me comen directamente con una cuchara.
    Estoy en el medio de los alfajores.
    En Minas Gerais también soy muy famoso, con otro nombre.`),
  card('jamon', 'Jamón', 'presunto cru, curado', ['Jamón serrano', 'Jamón ibérico'], `
    Puedo pasar tres años colgado en una bodega.
    Cortarme es un oficio y hasta hay concursos.
    El más caro viene de animales que comen bellotas.
    Me sirven en hojas muy finas, casi transparentes.
    Mi nombre se parece mucho a "jabón", y más de un turista pidió mal.
    El aire frío de la montaña me seca.
    Antes de secarme, me cubren de sal.
    En muchos bares españoles me ves en el techo.
    El "serrano" es uno de mis tipos.
    Soy la pierna del cerdo, salada y seca.`),
  card('gazpacho', 'Gazpacho', 'gaspacho', [], `
    Antes me llevaban los campesinos para soportar el calor.
    Mis primeras versiones no tenían nada rojo.
    Un poco de pan duro me hace más espeso.
    Llevo ajo, vinagre y aceite de oliva.
    El salmorejo es mi primo de Córdoba.
    Hoy me hacen en la licuadora en cinco minutos.
    También tengo pepino y pimiento.
    En verano me venden en cartón, como un jugo.
    Vengo de Andalucía.
    Soy una sopa fría de tomate.`),
  card('mate', 'Mate', 'chimarrão', ['El mate'], `
    Los guaraníes ya me conocían antes de los españoles.
    Decir "gracias" al devolverme significa que no quieres más.
    Una sola persona sirve a todo el grupo: el cebador.
    El agua no debe hervir, porque me quema.
    Paso de mano en mano entre amigos.
    El papa Francisco me tomaba en la calle.
    Necesito una bombilla de metal.
    Los uruguayos caminan con su termo por mí.
    Soy amargo y verde.
    En el sur de Brasil me llaman chimarrão.`),
  card('chocolate', 'Chocolate', 'chocolate', [], `
    Los aztecas me tomaban amargo y con chile.
    Mis granos sirvieron como moneda.
    Los perros no pueden comerme.
    España me llevó de América al resto de Europa.
    En México me usan en una salsa llamada mole.
    Cuando hace calor, me derrito en tu bolsillo.
    Puedo ser amargo, con leche o blanco.
    Suiza y Bélgica son famosas por mí.
    Me regalan en el Día de los Enamorados y en Pascua.
    Vengo del cacao.`),
  card('coffee', 'Café', 'café', [], `
    Una leyenda dice que unas cabras me descubrieron en Etiopía.
    Antes de tostarme, mis granos son verdes.
    En Madrid, "cortado" es una forma de pedirme.
    En Colombia, a mi versión pequeña la llaman "tinto".
    Si me tomas de noche, quizás no puedas dormir.
    Brasil me produce más que ningún otro país.
    Me sirven en una taza pequeña después del almuerzo.
    Con leche soy más suave.
    Mucha gente no empieza el día sin mí.
    Soy una bebida negra y caliente, con cafeína.`),
  card('cheese', 'Queso', 'queijo', [], `
    El de Cabrales pasa meses en una cueva.
    El manchego es de oveja y viene de la tierra de Don Quijote.
    En inglés dicen mi nombre para sonreír en las fotos.
    En Oaxaca me venden en forma de bola de hilos.
    Francia tiene cientos de tipos de mí.
    Puedo ser de vaca, de cabra o de oveja.
    Algunos de mis tipos tienen agujeros.
    Con vino estoy muy rico.
    Sin mí, una pizza está triste.
    Soy de leche, y a los ratones de los dibujos les encanto.`),
  card('bread', 'Pan', 'pão', [], `
    "Ser más bueno que yo" es ser una muy buena persona.
    Un refrán dice que, con hambre, no hay nada duro como yo.
    En México, uno de mis tipos es para el Día de Muertos.
    Necesito levadura para crecer.
    Si pasan dos días, me pongo duro.
    En España me ponen siempre en la mesa.
    Mi corteza es crujiente y mi miga es blanda.
    Por la mañana me tuestan y me ponen mantequilla.
    Con dos rebanadas de mí haces un sándwich.
    Me hacen con harina, y salgo del horno.`),
  card('egg', 'Huevo', 'ovo', ['Huevos'], `
    Colón, dicen, me puso de pie sobre una mesa.
    Si soy fresco, me hundo en el agua.
    En España, uno de mis platos se llama "rotos".
    Con aceite, me transformo en mayonesa.
    Pregunta famosa: ¿quién fue primero, yo o ella?
    Me venden por docenas.
    Me comen frito, duro o revuelto.
    En Pascua me hacen de chocolate.
    Por dentro soy blanco y amarillo.
    Las gallinas me ponen.`),
  card('banana', 'Plátano', 'banana · na Argentina: banana; na Venezuela: cambur; na Colômbia: banano', ['Banana', 'Banano', 'Cambur', 'Guineo'], `
    Mi planta parece un árbol, pero es una hierba gigante.
    En las islas Canarias me cultivan desde hace siglos.
    Ecuador me exporta a todo el mundo.
    En el Caribe, mi pariente verde y grande se come frito.
    Los tenistas me comen entre los juegos.
    Tengo mucho potasio.
    Me pongo negro si me dejas muchos días.
    En los dibujos animados, la gente se cae por mi culpa.
    Soy largo, curvo y amarillo.
    A los monos les encanto.`),
  card('pineapple', 'Piña', 'abacaxi · na Argentina e no Uruguai: ananá', ['Ananá', 'Ananás'], `
    Tardo más de un año en crecer.
    Colón me probó en la isla de Guadalupe.
    Costa Rica es uno de los países que más me exporta.
    En el sur de América, mi nombre también es un golpe con el puño.
    Estoy en los tacos al pastor.
    Algunos me ponen en la pizza y otros se enojan.
    Con ron y coco, soy un cóctel de Puerto Rico.
    Mi piel es dura y tiene puntas.
    Llevo una corona de hojas verdes.
    Soy una fruta tropical amarilla, ácida y dulce.`),
  card('avocado', 'Aguacate', 'abacate · na Argentina, no Chile e no Peru: palta', ['Palta'], `
    Nadie me corta bien sin cuidado con el cuchillo.
    Me ponen maduro más rápido junto a un plátano.
    México es el país que más me produce.
    En Chile me comen por la mañana con pan tostado.
    En Brasil me comen con azúcar; aquí, con sal.
    Tengo mucha grasa, pero de la buena.
    Me añaden a las ensaladas y al sushi.
    Adentro tengo una sola semilla, redonda y grande.
    Soy verde por fuera y casi amarillo por dentro.
    Sin mí no hay guacamole.`),
  card('french-fries', 'Papas fritas', 'batatas fritas · na Espanha: patatas fritas', ['Patatas fritas', 'Papas a la francesa'], `
    Bélgica dice que me inventó, pero mi apellido en inglés es de otro país.
    En el Perú soy parte del lomo saltado.
    En Canadá me sirven con queso y salsa: es la poutine.
    Los cocineros me echan al aceite dos veces.
    Con huevos rotos soy un plato típico de Madrid.
    A los niños les gusto más que las verduras.
    Fría ya no soy tan rica.
    Llevo sal y, muchas veces, kétchup.
    Soy larga y crujiente.
    Acompaño a la hamburguesa.`),
  card('garlic', 'Ajo', 'alho', [], `
    "Estar en el..." mi nombre es estar metido en un asunto.
    Con pan y agua, soy una sopa típica de Castilla.
    Los barcos antiguos me llevaban como medicina.
    Con aceite, me convierto en alioli.
    Los camarones de los bares españoles se cocinan conmigo.
    Tengo una cabeza, pero no pienso.
    Mis partes se llaman dientes, pero no muerdo.
    Dejo mal aliento.
    Soy blanco y pequeño, primo de la cebolla.
    Los vampiros me tienen miedo.`),
  card('honey', 'Miel', 'mel', [], `
    Me encontraron en tumbas de Egipto, todavía buena.
    Los mayas criaban a mis productoras, que no tenían aguijón.
    Los bebés de menos de un año no deben comerme.
    Mi nombre está en el primer viaje de los recién casados.
    Si hace frío, me pongo dura.
    Con limón, alivio la garganta.
    A los osos de los cuentos les encanto.
    Soy dulce, dorada y pegajosa.
    Vengo de las flores, pero no soy una planta.
    Las abejas me fabrican.`),
  card('milk', 'Leche', 'leite', [], `
    En España, mi nombre aparece en muchas expresiones groseras.
    Soy el primer alimento de tu vida.
    Uno de mis tipos es de almendra o de avena, pero no soy yo de verdad.
    Algunas personas no me toleran: les duele la barriga.
    Con arroz y canela, soy un postre muy querido.
    Tengo calcio para tus huesos.
    Me guardan en la nevera después de abrirme.
    De mí salen el queso y el yogur.
    Los niños me toman con cacao.
    Soy blanca y me dan las vacas.`),
  card('watermelon', 'Sandía', 'melancia', ['Patilla'], `
    Los egipcios ya me cultivaban hace miles de años.
    En una bandera de protesta, mis colores representan a un pueblo del Medio Oriente.
    En Japón me han vendido en forma de cubo.
    Me dan golpecitos para saber si estoy madura.
    Frida Kahlo me pintó en su último cuadro.
    Más del noventa por ciento de mí es agua.
    Peso mucho para llevarme a casa.
    En la playa me venden en tajadas.
    Mis semillas son negras.
    Soy verde por fuera y roja por dentro.`),
  card('ice-cream', 'Helado', 'sorvete · no México: nieve ou helado', ['Helados', 'Nieve'], `
    Marco Polo aparece en una de mis leyendas.
    Una ciudad de Venezuela tenía una tienda con más de 800 sabores de mí.
    En Buenos Aires me piden por cuarto de kilo, y va una moto a tu casa.
    Me ponen encima de una torta caliente.
    Hay que comerme rápido, sobre todo al sol.
    Los sabores más comunes son vainilla y chocolate.
    Me sirven en bolas.
    Vivo en el congelador.
    Me comen en un cono o en un vasito.
    Soy un postre muy frío.`),
  card('hamburger', 'Hamburguesa', 'hambúrguer', ['Hamburguesas'], `
    Mi nombre viene de una ciudad de Alemania.
    Una revista usa mi precio para comparar monedas.
    Tengo una versión de lentejas para los vegetarianos.
    En Uruguay me gana un primo: el chivito.
    Me piden "al punto" o "bien cocida".
    Me comen con las manos y les mancho la camisa.
    Llevo lechuga, tomate y queso.
    Soy la reina de la comida rápida.
    Me acompañan con papas y un refresco.
    Soy carne molida dentro de un pan redondo.`),
  card('vino', 'Vino', 'vinho', [], `
    En Mendoza hay una fiesta nacional en mi honor.
    El Malbec es uno de mis tipos.
    En La Rioja, un pueblo hace una batalla conmigo cada junio.
    Con fruta y hielo, me convierto en sangría.
    En la cata me miran, me huelen y al final me prueban.
    Algunos dicen que mejoro con los años.
    Duermo en barriles de madera.
    Cierran mi botella con un corcho.
    Puedo ser tinto, blanco o rosado.
    Me hacen con uvas.`),
  card('arroz', 'Arroz', 'arroz', [], `
    Llegué a España con los árabes.
    En Cuba, con frijoles negros, me llaman "moros y cristianos".
    Crezco con los pies en el agua.
    En Asia, "comer" y mi nombre son casi la misma palabra.
    Me lanzan a los novios en las bodas.
    Con leche soy un postre.
    El sushi no existe sin mí.
    Soy blanco o integral.
    Hay que lavarme, y crezco mucho en la olla.
    En Brasil me comen todos los días con frijoles.`),
  card('limon', 'Limón', 'limão', ['Limones'], `
    Los marineros me llevaban para no enfermarse.
    En la Argentina, Tucumán es mi capital.
    Con sal, acompaño al tequila.
    Quito el olor a pescado de las manos.
    Un poco de mí evita que la manzana se ponga oscura.
    Con azúcar y agua fría, soy una bebida de verano.
    Soy el "fuego" del ceviche.
    Si me chupas, cierras los ojos.
    En España soy amarillo; en México, casi siempre verde.
    Soy una fruta pequeña y muy ácida.`),
])
