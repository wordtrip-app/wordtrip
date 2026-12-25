import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Negócios e finanças.

export const BUSINESS = cards('business', [
  card('invoice', 'Factura', 'nota fiscal, fatura', [], `
    En la Argentina, también soy algo dulce del desayuno.
    Tengo un número que nunca se repite.
    Llevo los datos del vendedor y del cliente.
    Hoy muchas veces soy electrónica.
    Una empresa me manda y otra me paga.
    Sin mí, no puedes demostrar un gasto de trabajo.
    La fecha límite está escrita en mí.
    Muestro el impuesto por separado.
    Llego cada mes por la luz y por el teléfono.
    Soy el documento que dice qué compraste y cuánto debes.`),
  card('mortgage', 'Hipoteca', 'hipoteca, financiamento imobiliario', [], `
    Mucha gente me tiene durante treinta años.
    En el Monopoly también existo.
    En 2008, mi versión "basura" causó una crisis mundial.
    Las parejas me firman con ilusión y con miedo.
    Puedo ser de tipo fijo o variable.
    Antes de darme, el banco estudia tu sueldo.
    Si no me pagas, pierdes tu techo.
    Una parte de mí son intereses.
    Casi nadie compra un apartamento sin mí.
    Soy el préstamo para comprar una casa.`),
  card('budget', 'Presupuesto', 'orçamento', [], `
    Los países me discuten cada año en el Congreso.
    Mi nombre empieza como "previo": me haces antes.
    El plomero me da gratis, pero después cambia.
    Las bodas siempre me rompen.
    Si te pasas de mí, tienes un problema.
    Una hoja de cálculo es mi casa.
    Las familias me hacen a principio de mes.
    Digo cuánto puedes gastar en cada cosa.
    Pides tres de mí antes de hacer una obra.
    Soy el plan del dinero que entra y que sale.`),
  card('profit', 'Ganancia', 'lucro · na Espanha: beneficio', ['Ganancias', 'Beneficio', 'Beneficios', 'Utilidad', 'Utilidades', 'Lucro'], `
    Los socios me reparten a fin de año.
    Una ONG no me busca.
    Vender mucho no garantiza que yo exista.
    Los accionistas preguntan por mí primero.
    En la Argentina, un impuesto tiene mi nombre.
    Al principio, un negocio nuevo no me ve.
    Si bajas los costos, yo subo.
    Lo contrario de mí es la pérdida.
    Aparezco cuando vendes más caro de lo que compraste.
    Soy el dinero que queda después de pagar los gastos.`),
  card('salary', 'Sueldo', 'salário', ['Salario', 'Paga'], `
    Uno de mis nombres viene de la sal.
    En las entrevistas, todos quieren preguntar por mí, pero esperan.
    Tu colega no te dice cuánto es el suyo.
    El gobierno fija uno mínimo.
    En España llego doce o catorce veces al año.
    Desaparezco antes del día veinte.
    Pides que me aumenten.
    Llego a tu cuenta cada mes.
    Un voluntario no me recibe.
    Soy el dinero que te pagan por trabajar.`),
  card('tax', 'Impuesto', 'imposto', ['Impuestos', 'Tributo'], `
    Franklin decía que solo la muerte es tan segura como yo.
    Al Capone fue a la cárcel por no pagarme.
    En muchos países, uno de mis tipos se llama IVA.
    Algunos ricos se mudan a Andorra por mi culpa.
    En el aeropuerto, "duty free" quiere decir sin mí.
    Estoy escondido en el precio de casi todo.
    Conmigo se hacen escuelas y carreteras.
    Una vez al año haces una declaración para mí.
    Nadie me paga con alegría.
    Soy el dinero que le das al Estado.`),
  card('loan', 'Préstamo', 'empréstimo', ['Crédito', 'Empréstito'], `
    Las palabras que una lengua toma de otra también se llaman como yo.
    A un amigo, mejor hacerme por escrito.
    Hay tiburones que viven de mí, y no nadan.
    En la biblioteca, sirvo para llevarte un libro.
    Me pides cuando no te alcanza.
    Quieren saber tu historia antes de aprobarme.
    Me devuelves en cuotas.
    Al final pagas más de lo que recibiste.
    El banco me da y te cobra interés.
    Soy dinero que recibes hoy y devuelves después.`),
  card('interest', 'Interés', 'juros', ['Intereses'], `
    También soy lo que sientes por un tema que te gusta.
    En portugués, mi versión de los bancos tiene un nombre muy distinto.
    Cuando soy compuesto, crezco como una bola de nieve.
    La Biblia no me quiere mucho.
    El banco central me sube para bajar los precios.
    Si ahorras, me recibes; si debes, me pagas.
    La tarjeta me cobra altísimo.
    Me escriben con un número y un signo de porcentaje.
    Una tienda dice "doce cuotas sin..." mí.
    Soy el precio de usar dinero prestado.`),
  card('stock-market', 'Bolsa', 'bolsa de valores', ['Bolsa de valores', 'La bolsa', 'Mercado de valores'], `
    Mi nombre también es lo que te dan en el supermercado.
    Un toro y un oso son mis símbolos.
    En 1929 caí y arrastré al mundo.
    Mi índice en España se llama IBEX 35.
    Tengo días verdes y días rojos.
    Abro por la mañana y cierro por la tarde.
    Los nervios me hacen bajar.
    La más famosa del mundo está en Wall Street.
    Algunos se hacen ricos conmigo, y otros lo pierden todo.
    En mí se compran y se venden acciones.`),
  card('dividend', 'Dividendo', 'dividendo', ['Dividendos'], `
    En matemáticas, soy el número que se reparte.
    Puedo llegar cada trimestre o una vez al año.
    Una empresa joven casi nunca me paga.
    Algunos jubilados viven de mí.
    Si el año fue malo, desaparezco.
    La junta vota si me da o no.
    Para recibirme, no tienes que vender nada.
    Cuantas más acciones tienes, más grande soy.
    Me pagan con las ganancias.
    Soy la parte que recibe cada accionista.`),
  card('inflation', 'Inflación', 'inflação', [], `
    En la Argentina soy tema de conversación en cada café.
    Los globos también tienen algo de mí.
    Venezuela le quitó catorce ceros a su moneda por mi culpa.
    Me miden con una lista de compras.
    Si soy muy alta, los menús se escriben a lápiz.
    Los ahorros debajo del colchón me odian.
    El banco central lucha contra mí.
    Tu sueldo es el mismo, pero compras menos.
    El café de hoy vale más que el del año pasado.
    Soy la subida general de los precios.`),
  card('bankruptcy', 'Quiebra', 'falência', ['Bancarrota'], `
    Uno de mis nombres viene de un banco roto en Italia.
    Walt Disney me conoció antes de crear a Mickey.
    Un juez decide muchas cosas cuando llego.
    En el Monopoly, soy el final del juego para ti.
    Las tiendas liquidan todo por mi causa.
    Los empleados cobran primero, si queda algo.
    Muchos restaurantes me conocen en su primer año.
    Los abogados trabajan mucho conmigo.
    Las deudas son más grandes que todo lo demás.
    Llego cuando una empresa ya no puede pagar y cierra.`),
  card('aguinaldo', 'Aguinaldo', 'décimo terceiro salário · na Espanha: paga extra', ['Paga extra', 'Prima', 'Décimo tercer sueldo', 'Paga extraordinaria', 'Prima de Navidad'], `
    En Puerto Rico, también soy una canción de Navidad.
    Antes era una canasta o una moneda para los empleados.
    En la Argentina llego en dos mitades: junio y diciembre.
    En México me pagan antes del 20 de diciembre.
    Mucha gente ya me gastó antes de recibirme.
    Las tiendas me esperan con ofertas.
    Si trabajaste medio año, recibes la mitad de mí.
    En Brasil me cuentan como el mes número trece.
    Con mi ayuda compras los regalos.
    Soy un sueldo extra de fin de año.`),
  card('sucursal', 'Sucursal', 'filial, agência', ['Filial'], `
    Un brasileño me conoce por otra palabra, la de los hijos.
    Cierro muchas de mis puertas por culpa de las aplicaciones.
    Tengo un gerente, pero no soy independiente.
    Mis reglas vienen de otra ciudad.
    Si el negocio va bien, nacen más de mí.
    Tengo el mismo logotipo que mis hermanas.
    Un banco puede tener miles de mí.
    La página web te dice cuál de nosotras queda más cerca.
    La casa central me manda.
    Soy una oficina o tienda más de la misma empresa.`),
  card('receipt', 'Recibo', 'recibo, comprovante', ['Tique', 'Ticket', 'Boleta', 'Comprobante'], `
    Mis letras se borran con el tiempo.
    El cajero te pregunta si me quieres.
    Duermo en el fondo de tu bolso.
    Para cambiar una camisa, me necesitas.
    Hoy a veces llego por correo electrónico.
    Tu jefe me pide después de un viaje de trabajo.
    Soy un papelito largo y fino.
    En el supermercado, puedo medir medio metro.
    Me dan después de pagar, no antes.
    Soy la prueba de que ya pagaste.`),
  card('refund', 'Reembolso', 'reembolso', ['Devolución'], `
    Las aerolíneas inventan mil razones para no darme.
    A veces me ofrecen como un vale, y no es lo mismo.
    Tardo entre cinco y diez días en aparecer en la tarjeta.
    Hay que llenar un formulario para tenerme.
    Los turistas me piden en el aeropuerto por el IVA.
    Sin el papel de compra, es difícil recibirme.
    Me pides si cancelan el concierto.
    Un producto roto me da derecho a existir.
    "Satisfecho o le devolvemos su dinero" habla de mí.
    Soy el dinero que la tienda te regresa.`),
  card('discount', 'Descuento', 'desconto', ['Rebaja', 'Oferta', 'Descuentos'], `
    En el fútbol, mi tiempo es el que añade el árbitro.
    Los estudiantes y los jubilados me piden con un carné.
    Algunas tiendas suben el precio antes de mostrarme.
    En enero, España se llena de mí.
    Un código secreto me activa en internet.
    Pagar en efectivo a veces me trae.
    Si regateas bien, me consigues.
    El Viernes Negro vive de mí.
    Me escriben así: -30 %.
    Por mí, pagas menos.`),
  card('contract', 'Contrato', 'contrato', [], `
    Una palabra dada y un apretón de manos valían como yo.
    Tengo letra pequeña al final.
    En los cuentos, el diablo me firma con sangre.
    Hay uno de alquiler, otro de trabajo y otro de matrimonio.
    Los futbolistas cambian de equipo cuando termino.
    Un notario a veces me mira.
    Si me rompes, vas a tener que pagar.
    Me lees entero, o eso dices.
    Necesito dos copias.
    Soy un acuerdo escrito que las dos partes firman.`),
  card('insurance', 'Seguro', 'seguro', ['Póliza', 'Póliza de seguro'], `
    También soy un adjetivo: sin peligro o sin dudas.
    En México, el "social" es también una red de hospitales.
    Algunos cantantes me compran para su voz o sus piernas.
    Pagas por mí y esperas no usarme.
    Los de Londres empezaron conmigo en un café.
    Cuesta más si eres joven y tienes una moto.
    Hay uno de viaje, otro de salud y otro de vida.
    Si chocas, me llamas.
    Tengo una franquicia: una parte la pagas tú.
    Pago yo si te roban el carro o se quema tu casa.`),
  card('pension', 'Jubilación', 'aposentadoria', ['Pensión', 'Retiro'], `
    Uno de mis nombres se parece a "júbilo", alegría.
    Los gobiernos me cambian y la gente sale a la calle.
    En Francia, las huelgas por mí son famosas.
    Aportas para mí durante décadas.
    Los jóvenes creen que nunca me van a ver.
    Llego hacia los 65 años.
    Con mi llegada, hay tiempo para viajar.
    Los abuelos hacen fila en el banco por mí.
    Conmigo ya no suena el despertador.
    Soy el dinero de quien ya dejó de trabajar por su edad.`),
  card('revenue', 'Ingresos', 'receita, faturamento', ['Ingreso', 'Facturación'], `
    Mi singular también es la entrada de un paciente en el hospital.
    Los gastos y yo vivimos en la misma hoja.
    No confundas mi nombre con el de tu bolsillo final.
    Una aplicación gratis me gana con anuncios.
    Si dependo de un solo cliente, es peligroso.
    En los balances, estoy arriba.
    Una empresa puede tenerme en millones y, aun así, perder.
    Subo cuando se vende más.
    Los artistas me reciben por sus canciones.
    Somos todo el dinero que entra, antes de restar los costos.`),
  card('investor', 'Inversionista', 'investidor · na Espanha: inversor', ['Inversor', 'Inversora'], `
    Warren Buffett es el más famoso como yo.
    En un programa de televisión, soy un tiburón.
    No pongo todos los huevos en la misma canasta.
    Quiero ver tu plan antes de abrir la billetera.
    Acepto el riesgo si el premio es bueno.
    Leo las noticias económicas con el desayuno.
    A cambio, te pido una parte de la empresa.
    Uno "ángel" ayuda a los negocios que nacen.
    Compro acciones, terrenos o bonos.
    Pongo mi dinero hoy para ganar más mañana.`),
  card('credit-card', 'Tarjeta de crédito', 'cartão de crédito', ['Tarjeta'], `
    Nací porque un hombre olvidó su billetera en un restaurante.
    Tengo un secreto de tres números en la espalda.
    Ya casi no me metes en la máquina: me acercas.
    Doy millas para viajar.
    Con un "clic" de internet, me usas sin tocarme.
    Los hoteles me piden como garantía.
    Conmigo es muy fácil gastar de más.
    Si pagas solo el mínimo, estás perdido.
    Soy de plástico y vivo en tu cartera.
    Compras hoy conmigo y pagas a fin de mes.`),
  card('savings', 'Ahorros', 'economias, poupança', ['Ahorro'], `
    Una hormiga me tenía; una cigarra, no.
    Un cerdito de cerámica me guarda.
    La abuela me escondía debajo del colchón.
    Los expertos dicen: el diez por ciento cada mes.
    Un viaje a Toledo puede terminar conmigo.
    En una emergencia, me necesitas.
    Crezco poquito a poco.
    La inflación me come por las noches.
    Una cuenta del banco lleva mi nombre.
    Somos el dinero que no gastas y guardas.`),
  card('debt', 'Deuda', 'dívida', ['Deudas'], `
    Don Ramón, de la vecindad del Chavo, tenía una de catorce meses.
    Los países también tienen una, y es enorme.
    La externa preocupó a toda América Latina en los años ochenta.
    Hay empresas que llaman por teléfono solo por mí.
    Mejor no dormir conmigo.
    Puedo pasar a los hijos con la herencia.
    Si solo pagas el interés, sigo igual.
    Muchos estudiantes de Estados Unidos terminan la carrera conmigo.
    La tarjeta me hace crecer.
    Soy el dinero que tienes que devolver.`),
  card('merger', 'Fusión', 'fusão', [], `
    La cocina que mezcla Perú y Japón lleva mi nombre.
    El Sol brilla gracias a mí.
    El jazz y el flamenco también me hacen.
    Los empleados me temen: sobran escritorios.
    El gobierno puede prohibirme si no queda competencia.
    Los bancos españoles me hicieron muchas veces.
    Hay que elegir un solo nombre y un solo jefe.
    No soy una compra: las dos deciden juntas.
    Conmigo, uno más uno es uno.
    Dos empresas se unen y forman una sola.`),
  card('auction', 'Subasta', 'leilão · na América Latina: também remate', ['Remate'], `
    Aquí, rascarte la nariz puede salirte caro.
    Una pintura de Banksy se destruyó sola en una.
    El sitio eBay nació con mi idea.
    Sotheby's y Christie's viven de mí.
    En los mercados de pescado hay una cada madrugada.
    Hay un precio de salida.
    La gente levanta una paleta con un número.
    "¡A la una, a las dos y a las tres!"
    Un martillo cierra la venta.
    Gana quien ofrece más dinero.`),
  card('recession', 'Recesión', 'recessão', [], `
    Los economistas me reconocen tarde.
    Dos trimestres malos seguidos, y dicen mi nombre.
    Los gobiernos prefieren llamarme "desaceleración".
    Si dura años, me convierto en depresión.
    La pandemia de 2020 trajo una muy rápida.
    En esos meses se venden menos carros.
    Las empresas no contratan a nadie.
    El desempleo sube conmigo.
    La gente gasta menos por miedo.
    Soy el período en que la economía de un país baja.`),
  card('cryptocurrency', 'Criptomoneda', 'criptomoeda', ['Criptomonedas', 'Bitcoin', 'Cripto'], `
    Alguien pagó dos pizzas conmigo, y hoy valdrían una fortuna.
    Nadie sabe quién es mi creador, Satoshi.
    El Salvador me hizo oficial en 2021.
    Me "minan", pero sin pico ni pala.
    Si olvidas tu clave, me pierdes para siempre.
    Un perro japonés es la cara de una de mis hermanas.
    Gasto muchísima electricidad.
    Subo y bajo como una montaña rusa.
    Ningún banco central me controla.
    Soy dinero que solo existe en internet.`),
  card('franchise', 'Franquicia', 'franquia', ['Franquicias'], `
    En los seguros, soy la parte que pagas tú.
    En Hollywood, soy una saga con muchas películas.
    El dueño no puede cambiar ni el color de la pared.
    Compras un negocio que ya funciona.
    Me dan un manual para todo.
    Pagas un porcentaje cada mes a la marca.
    Hay muchas de mí en los centros comerciales.
    El sabor es igual en Lima y en Madrid.
    McDonald's crece gracias a mí.
    Abres tu tienda con el nombre de una marca famosa.`),
])
