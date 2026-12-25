import { card, cards } from './helpers.ts'

// 🕵️ ¿Quién soy? · Objetos de casa. Many change names from country to country: the clues avoid
// adjectives with a gender when the names have different ones (la nevera, el refrigerador).

export const HOME = cards('home', [
  card('refrigerator', 'Nevera', 'geladeira · no México: refrigerador; na Argentina: heladera; na Espanha: nevera ou frigorífico', ['Refrigerador', 'Heladera', 'Frigorífico', 'Refrigeradora', 'Refri'], `
    La gente me abre, me mira y me cierra sin sacar nada.
    Trabajo las 24 horas, todos los días del año.
    Antes de mí, la gente usaba sal y bloques de hielo.
    Hago un ruidito por la noche.
    En mi puerta hay imanes de muchos viajes.
    Tengo una luz que se enciende cuando me abres.
    Si se va la electricidad, hay que comer todo rápido.
    Muchas veces tengo un congelador arriba o abajo.
    Vivo en la cocina y soy grande.
    Guardo la comida fría.`),
  card('microwave', 'Microondas', 'micro-ondas', ['Horno de microondas'], `
    Me inventaron por casualidad, gracias a un radar.
    Un chocolate derretido en un bolsillo empezó mi historia.
    Si pones metal dentro de mí, salen chispas.
    Por dentro tengo un plato que gira.
    Los huevos enteros explotan conmigo.
    En las oficinas hay una fila para usarme al mediodía.
    Aviso con un "bip" cuando termino.
    En pocos minutos hago palomitas.
    Caliento la leche en un minuto.
    Soy una caja eléctrica que calienta la comida sin fuego.`),
  card('toaster', 'Tostadora', 'torradeira', ['Tostador'], `
    En los dibujos animados, lanzo la comida al techo.
    Debajo tengo una bandeja que casi nadie limpia.
    Tengo un botón con números del 1 al 6.
    Me usan sobre todo por la mañana.
    Nunca metas un tenedor dentro de mí.
    Me pongo roja y muy caliente por dentro.
    Dejo un olor rico en la cocina.
    Suelo tener dos ranuras largas.
    Cuando termino, algo salta.
    Dejo el pan caliente y crujiente.`),
  card('washing-machine', 'Lavadora', 'máquina de lavar roupa · na Argentina: lavarropas', ['Lavarropas'], `
    Todos dicen que me como un calcetín de cada par.
    Si me llenan mal, camino por el cuarto.
    En España vivo muchas veces en la cocina.
    Tengo un programa rápido y otro para cosas delicadas.
    Algunos encuentran monedas en mí.
    Al final giro muy, muy rápido.
    Un calcetín rojo conmigo puede ser una tragedia.
    Uso agua y detergente.
    Tengo una puerta redonda de vidrio.
    Dejo limpia la ropa sucia.`),
  card('vacuum-cleaner', 'Aspiradora', 'aspirador de pó · na Espanha: aspirador ou aspiradora', ['Aspirador'], `
    Mis primeros modelos llegaban a la casa en un carro con caballos.
    Los gatos me odian.
    Hoy tengo un hijo robot que trabaja solo.
    Hago mucho ruido.
    Tengo un tubo largo.
    A veces me trago una pieza de un juguete.
    Tengo una bolsa o un depósito que hay que vaciar.
    Las alfombras me necesitan.
    Hago el trabajo de la escoba, pero con electricidad.
    Me trago el polvo del suelo.`),
  card('iron', 'Plancha', 'ferro de passar', [], `
    Antes me llenaban de carbón.
    En España, mi nombre también es una forma de cocinar.
    Cuando sales de viaje, te preguntas si me apagaste.
    Echo vapor.
    Tengo punta, como un barco.
    Nunca me dejes boca abajo sobre la tela.
    Quemo si me tocas.
    Trabajo sobre una tabla larga.
    Las camisas me necesitan más que los jeans.
    Quito las arrugas de la ropa.`),
  card('licuadora', 'Licuadora', 'liquidificador · na Espanha: batidora', ['Batidora', 'Licuador'], `
    Los bares del Caribe no pueden vivir sin mí.
    Hay que ponerme la tapa, o la cocina queda pintada.
    Despierto a toda la familia los domingos.
    Tengo un motor abajo y un vaso grande arriba.
    Puedo romper el hielo.
    En el sur de España me usan para el gazpacho.
    Preparo salsas y sopas en un minuto.
    Tengo cuchillas que giran.
    Con leche y fruta hago un batido.
    Hago jugos en casa.`),
  card('dishwasher', 'Lavaplatos', 'lava-louças · na Espanha: lavavajillas', ['Lavavajillas', 'Lavaplatos automático'], `
    Me inventó una mujer rica porque sus empleados rompían su porcelana.
    En cada familia hay una sola persona que me sabe cargar.
    Gasto menos agua que tus manos.
    La madera y yo no somos amigos.
    Uso una pastilla especial y un poco de sal.
    Tengo dos cestas que salen hacia afuera.
    Trabajo después de la cena.
    Los vasos salen de mí brillantes.
    Evito muchas peleas en casa.
    Limpio los platos sin que te mojes las manos.`),
  card('bed', 'Cama', 'cama', [], `
    Un tercio de tu vida lo pasas conmigo.
    Los niños creen que hay un monstruo debajo de mí.
    Puedo ser individual o matrimonial.
    En los hoteles me hacen cada mañana.
    Los lunes es muy difícil dejarme.
    Los niños saltan sobre mí.
    Cuando estás enfermo, el médico te manda conmigo.
    Me cubren con sábanas.
    Tengo un colchón.
    Te acuestas en mí para dormir.`),
  card('pillow', 'Almohada', 'travesseiro', [], `
    "Consultarlo conmigo" es pensar algo hasta mañana.
    Mi nombre viene del árabe.
    Los niños hacen guerras conmigo.
    En el avión llevas una versión mía en el cuello.
    Algunos me abrazan toda la noche.
    El hada o el ratón de los dientes busca debajo de mí.
    Puedo ser de plumas o de espuma.
    Llevo una funda que se lava.
    Soy blanda y vivo en el dormitorio.
    Pones la cabeza en mí para dormir.`),
  card('blanket', 'Manta', 'cobertor · no México e na Colômbia: cobija; na Argentina e no Chile: frazada', ['Cobija', 'Frazada', 'Cobertor'], `
    Los pueblos de los Andes me hacen con lana de alpaca.
    Un amigo de Snoopy no se separa de mí.
    En los aviones me dan en una bolsa de plástico.
    Las parejas pelean por mí a medianoche.
    En el sofá, soy perfecta para ver una serie.
    Con dos sillas y conmigo, un niño hace una casita.
    En verano duermo en el armario.
    Puedo ser de lana, y hasta eléctrica.
    Me ponen encima de las sábanas.
    Te doy calor en la cama.`),
  card('mirror', 'Espejo', 'espelho', [], `
    Dicen que, si me rompes, tendrás siete años de mala suerte.
    Los vampiros no aparecen en mí.
    Alicia pasó al otro lado de mí.
    En el Salar de Uyuni, el agua parece uno de mí.
    Una reina mala me hacía siempre la misma pregunta.
    Cambio la izquierda por la derecha.
    El baño después de una ducha caliente me deja sin vista.
    Los carros tienen tres.
    Te peinas y te maquillas frente a mí.
    Me miras y te ves a ti.`),
  card('toothbrush', 'Cepillo de dientes', 'escova de dentes', ['Cepillo dental', 'Cepillo'], `
    Mis primeros modelos, en China, tenían pelos de cerdo.
    Debes cambiarme cada tres meses.
    No me prestes a nadie, ni a tu pareja.
    Siempre me olvidan al hacer la maleta.
    Vivo de pie en un vaso.
    Tengo un modelo eléctrico que vibra.
    Me usas después de cada comida.
    Trabajo dos minutos en tu boca.
    Mi mejor amiga es una pasta de menta.
    A los dentistas les encanta que me uses.`),
  card('towel', 'Toalla', 'toalha de banho', [], `
    Los turistas me dejan sobre la silla de la piscina para guardar su lugar.
    "Tirarme" es rendirse, como en el boxeo.
    Un libro de ciencia ficción dice que todo viajero debe llevarme.
    En los hoteles me doblan en forma de cisne.
    En el gimnasio te limpio el sudor.
    Los brasileños creen que también cubro la mesa, pero eso es un mantel.
    Me pongo dura si me secan al sol.
    En la playa te acuestas sobre mí.
    Vivo en el baño, colgada.
    Te seco después de la ducha.`),
  card('umbrella', 'Paraguas', 'guarda-chuva', ['Sombrilla'], `
    Una niñera famosa vuela conmigo.
    Abrirme dentro de casa trae mala suerte, dicen.
    Mi nombre dice exactamente para qué sirvo.
    Me olvidan en los taxis y en los restaurantes.
    El viento fuerte me da la vuelta.
    En Londres me llevan todo el año.
    Cuando parece que no me necesitas, me necesitas.
    Me abro como una flor.
    Vivo cerca de la puerta.
    Te protejo de la lluvia.`),
  card('clock', 'Reloj', 'relógio', [], `
    Al principio fui de sol, de agua y de arena.
    Dalí me pintó blando, como un queso al sol.
    En la Puerta del Sol, millones de españoles me miran el 31 de diciembre.
    Los suizos son famosos por hacerme.
    El conejo de Alicia me mira y corre.
    Hablo muy bajito: tic, tac.
    Dos veces al año, muchos países me cambian.
    Vivo en la pared o en tu muñeca.
    Tengo agujas, pero no coso.
    Te digo la hora.`),
  card('sofa', 'Sofá', 'sofá', ['Sillón'], `
    Mi nombre viene del árabe.
    Los Simpson corren hacia mí en cada capítulo.
    El control remoto y muchas monedas se pierden en mí.
    Freud tenía uno de mis parientes en su consultorio.
    Los amigos sin hotel duermen conmigo.
    El perro sabe que no puede subir, pero sube.
    Tengo cojines.
    Quepo en una sala, pero no paso por la puerta.
    Dos o tres personas caben en mí.
    Te sientas en mí para ver la televisión.`),
  card('remote-control', 'Control remoto', 'controle remoto · na Espanha: mando (a distancia)', ['Mando', 'Mando a distancia', 'Control'], `
    Quien me tiene en la mano, manda en la sala.
    Mi primer modelo tenía un cable y se llamaba "Lazy Bones".
    Cuando fallo, la gente me golpea o me aprieta más fuerte.
    Siempre desaparezco entre los cojines.
    Uso dos pilas pequeñas.
    Hoy tengo un botón solo para Netflix.
    Hay otro para el aire acondicionado.
    Tengo muchos botones que nadie usa.
    Subo y bajo el volumen.
    Cambio de canal sin que te levantes.`),
  card('scissors', 'Tijeras', 'tesoura', ['Tijera'], `
    Gano al papel, pero pierdo con la piedra.
    Hay modelos especiales para los zurdos.
    En el fútbol, mi nombre es también una patada en el aire.
    Eduardo tenía dos en lugar de manos.
    Los niños usan una versión sin punta.
    Hablan de mí en plural, aunque sea solo una.
    Un sastre no trabaja sin mí.
    Tengo dos agujeros para los dedos.
    El peluquero me usa todo el día.
    Corto papel, tela y pelo.`),
  card('broom', 'Escoba', 'vassoura', [], `
    También soy un juego de cartas españolas en el que hay que sumar quince.
    Detrás de la puerta, hago que las visitas se vayan.
    Harry Potter juega un partido montado en mí.
    Antes me hacían con ramas secas.
    Mi compañero es el recogedor.
    No uso electricidad ni hago ruido.
    Bailas conmigo si nadie te ve.
    Tengo un palo largo.
    Las brujas vuelan conmigo.
    Barres el suelo conmigo.`),
  card('key', 'Llave', 'chave', [], `
    San Pedro tiene las del cielo.
    En las artes marciales, soy una forma de sujetar a alguien.
    En algunos países, también abro y cierro el agua.
    Muchos hoteles ya me cambiaron por una tarjeta.
    La gente guarda una copia mía debajo de una maceta.
    En los puentes, las parejas me tiran al río.
    Me buscas en todos los bolsillos al llegar a casa.
    Vivo con mis hermanas en un aro.
    Soy pequeña y de metal.
    Abro y cierro la puerta.`),
  card('candle', 'Vela', 'vela', [], `
    También soy la tela que mueve un barco.
    En la noche del 7 de diciembre, Colombia se llena de mí.
    "Pasar la noche en..." mi nombre es no dormir.
    Antes me hacían con grasa de animales.
    Cuanto más trabajo, más pequeña soy.
    El viento es mi enemigo.
    Tengo una mecha y soy de cera.
    Las iglesias están llenas de mí.
    Me encienden cuando se va la luz.
    Me soplas en tu cumpleaños.`),
  card('frying-pan', 'Sartén', 'frigideira', ['Paila'], `
    En España soy femenina; en otros países, a veces masculina.
    "Tenerme por el mango" es mandar en una situación.
    En una película de Disney, una princesa de pelo largo pelea conmigo.
    Si soy antiadherente, no me limpies con metal.
    Los panqueques saltan en mí.
    Trabajo con aceite caliente.
    Soy redonda y poco profunda.
    Tengo un solo mango, largo.
    Vivo en la cocina, sobre el fuego.
    Fríes un huevo en mí.`),
  card('curtain', 'Cortina', 'cortina', ['Cortinas'], `
    Una de hierro dividió Europa durante la Guerra Fría.
    Una escena famosa de Hitchcock ocurre detrás de mí, en el baño.
    Los gatos suben por mí.
    Una de humo sirve para distraer a la gente.
    Los niños se esconden detrás de mí y se les ven los pies.
    Cuelgo de una barra.
    El viento me mueve.
    En los hoteles soy muy oscura.
    Me cierras para que los vecinos no te vean.
    Soy de tela y cubro la ventana.`),
  card('hanger', 'Percha', 'cabide · no México e na Colômbia: gancho', ['Gancho', 'Colgador', 'Gancho de ropa'], `
    En los hoteles, a veces no puedes sacarme del todo.
    Con una de metal, algunos abrían carros en las películas.
    Tengo forma de triángulo.
    En la tintorería me dan gratis.
    Tengo un modelo especial para pantalones.
    Vivo a oscuras con muchas iguales a mí.
    Puedo ser de madera, de plástico o de alambre.
    Tengo hombros, pero no tengo brazos.
    Conmigo, la camisa no se arruga.
    Cuelgas la ropa en mí, dentro del armario.`),
  card('doorbell', 'Timbre', 'campainha', [], `
    Los niños traviesos me tocan y salen corriendo.
    El perro se vuelve loco cuando me oye.
    En la escuela anuncio el recreo.
    Hoy algunos de mis modelos tienen cámara.
    La bicicleta también tiene uno.
    Mi nombre también es el "color" de una voz.
    Si no funciono, hay que golpear.
    Hago "ding, dong".
    Soy un botón al lado de la entrada.
    Me tocan las visitas cuando llegan.`),
  card('trash-can', 'Basurero', 'lixeira · na Espanha: cubo de basura ou papelera', ['Bote de basura', 'Cubo de basura', 'Papelera', 'Tacho de basura', 'Tacho', 'Caneca', 'Cubo de la basura', 'Zafacón', 'Cesto de basura'], `
    También vivo en tu computadora, en una esquina de la pantalla.
    Los mapaches y los perros de la calle me visitan de noche.
    A veces me abren con el pie.
    En los parques estoy en cada esquina.
    Los jugadores de oficina me usan como aro de baloncesto.
    Nadie quiere vaciarme.
    Si no me limpian, huelo mal.
    Hay uno para el papel, otro para el vidrio y otro para el plástico.
    Llevo dentro una bolsa.
    Tiras en mí lo que ya no sirve.`),
  card('light-bulb', 'Bombilla', 'lâmpada · no México: foco; na Colômbia: bombillo; na Argentina: lamparita', ['Foco', 'Bombillo', 'Lamparita', 'Ampolleta', 'Bombita'], `
    En la Argentina, mi nombre español es lo que usas para tomar mate.
    En los cómics, aparezco encima de la cabeza cuando hay una idea.
    ¿Cuántas personas hacen falta para cambiarme? Hay mil chistes sobre eso.
    Una de mis hermanas brilla en California desde 1901.
    Hoy casi todas somos LED.
    Me aprietan girando.
    Soy de vidrio y muy frágil.
    Edison es famoso por mí.
    Vivo en el techo o en la lámpara.
    Doy luz cuando tocas el interruptor.`),
  card('toilet-paper', 'Papel higiénico', 'papel higiênico', ['Papel de baño', 'Papel sanitario', 'Rollo de papel higiénico', 'Papel toilette'], `
    En 2020, la gente compró muchísimo de mí en todo el mundo.
    Hay un debate eterno: ¿caigo por delante o por detrás?
    Un perrito labrador me anuncia en la televisión española.
    Con todo mi cuerpo haces una momia para un disfraz.
    Me venden en paquetes de 4, de 12 o de 24.
    Puedo tener dos o tres capas.
    Cuando termino, solo queda un tubo de cartón.
    Soy un rollo blanco y suave.
    Es terrible descubrir demasiado tarde que ya no estoy.
    Vivo en el baño, al lado del inodoro.`),
  card('vaso', 'Vaso', 'copo', ['Vasos'], `
    "Ahogarse en uno de agua" es sufrir por algo pequeño.
    Los optimistas me ven medio lleno.
    Engaño a los brasileños: no sirvo para poner flores.
    Mi prima elegante, con pie, se llama copa.
    Si caigo al suelo, soy mil pedazos.
    Hay uno de plástico en todas las fiestas de niños.
    Las mesas quedan con un círculo mío si estoy mojado.
    No tengo asa, y por eso no soy una taza.
    Puedo ser de vidrio, de papel o de plástico.
    Bebes agua en mí.`),
])
