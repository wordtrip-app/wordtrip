import type { DirectionWord, Route } from '../trail.ts'

// The directions trail in the Spanish course: the five challenges and the maps of the English one
// (../trail.ts), with their own words, routes and place names. Where Latin America and Spain
// differ (cuadra/manzana, elevador/ascensor), the card asks for the word that works in most places
// and the translation tells the other one.

const w = (en: string, pt: string, emoji: string): DirectionWord => ({ en, pt, emoji })
const r = (text: string, pt: string, to: string): Route => ({ text, pt, to })

export interface SpanishChallenge {
  about: string
  words: DirectionWord[]
  routes: Route[]
  /** Spanish name of each place of the map, by place id. */
  places: Record<string, string>
  /** Replaces the text above the map when the English one names something in English. */
  intro?: string
}

export const SPANISH_CHALLENGES: Record<string, SpanishChallenge> = {
  words: {
    about: 'Izquierda, derecha, recto, esquina, cuadra, al lado, enfrente… e o primeiro "Siga o caminho" num bairro pequeno.',
    places: {
      bakery: 'la panadería', bank: 'el banco', supermarket: 'el supermercado', school: 'la escuela', pharmacy: 'la farmacia', 'post-office': 'el correo',
      museum: 'el museo', hotel: 'el hotel', cinema: 'el cine', 'bus-stop': 'la parada de autobús', restaurant: 'el restaurante', park: 'el parque',
    },
    words: [
      w('la izquierda', 'a esquerda', '⬅️'), w('la derecha', 'a direita', '➡️'), w('recto', 'reto, em frente (também: derecho)', '⬆️'),
      w('doble a la izquierda', 'vire à esquerda (também: gire)', '↰'), w('doble a la derecha', 'vire à direita (também: gire)', '↱'), w('siga recto', 'siga reto', '🚶'),
      w('regrese', 'volte', '↩️'), w('pare', 'pare', '✋'), w('la esquina', 'a esquina', '📐'),
      w('la cuadra', 'o quarteirão (na Espanha, la manzana)', '🏘️'), w('la calle', 'a rua', '🛣️'), w('la avenida', 'a avenida', '🛤️'),
      w('el paso de peatones', 'a faixa de pedestres', '🦓'), w('el semáforo', 'o semáforo', '🚦'), w('la acera', 'a calçada (também: la vereda, la banqueta)', '🚶‍♀️'),
      w('al lado de', 'ao lado de', '👫'), w('enfrente de', 'em frente a (do outro lado)', '↔️'), w('entre', 'entre', '↕️'),
      w('delante de', 'na frente de', '🔜'), w('detrás de', 'atrás de', '🔙'), w('a su izquierda', 'à sua esquerda', '👈'),
      w('a su derecha', 'à sua direita', '👉'), w('al final de la calle', 'no fim da rua', '🔚'), w('cerca', 'perto', '📍'),
      w('lejos', 'longe', '🗺️'), w('la primera esquina', 'a primeira esquina', '1️⃣'), w('la segunda esquina', 'a segunda esquina', '2️⃣'),
      w('Disculpe, ¿dónde está el banco?', 'Com licença, onde fica o banco?', '🙋'), w('¿Cómo llego al parque?', 'Como eu chego ao parque?', '❓'),
      w('¿Queda lejos?', 'Fica longe?', '🤔'),
    ],
    routes: [
      r('Siga recto. La panadería está a su izquierda.', 'Siga reto. A padaria fica à sua esquerda.', 'bakery'),
      r('Siga recto. El banco está a su derecha, antes de la primera esquina.', 'Siga reto. O banco fica à sua direita, antes da primeira esquina.', 'bank'),
      r('Doble a la derecha en la primera esquina. La farmacia está a su derecha.', 'Vire à direita na primeira esquina. A farmácia fica à sua direita.', 'pharmacy'),
      r('Doble a la derecha en la primera esquina. El correo está a su izquierda.', 'Vire à direita na primeira esquina. O correio fica à sua esquerda.', 'post-office'),
      r('Doble a la izquierda en la primera esquina. La escuela está a su derecha.', 'Vire à esquerda na primeira esquina. A escola fica à sua direita.', 'school'),
      r('Doble a la izquierda en la primera esquina. El supermercado está a su izquierda.', 'Vire à esquerda na primeira esquina. O supermercado fica à sua esquerda.', 'supermarket'),
      r('Siga recto y pase la primera esquina. El hotel está a su derecha.', 'Siga reto e passe a primeira esquina. O hotel fica à sua direita.', 'hotel'),
      r('Pase la primera esquina. El museo está a su izquierda, enfrente del hotel.', 'Passe a primeira esquina. O museu fica à sua esquerda, em frente ao hotel.', 'museum'),
      r('Siga recto hasta el final de la calle. Va a ver el parque.', 'Siga reto até o fim da rua. O senhor vai ver o parque.', 'park'),
      r('Doble a la derecha en la segunda esquina. La parada de autobús está a su derecha.', 'Vire à direita na segunda esquina. O ponto de ônibus fica à sua direita.', 'bus-stop'),
      r('Doble a la derecha en la segunda esquina. El restaurante está a su izquierda, enfrente de la parada.', 'Vire à direita na segunda esquina. O restaurante fica à sua esquerda, em frente ao ponto.', 'restaurant'),
      r('Doble a la izquierda en la segunda esquina. El cine está a su izquierda.', 'Vire à esquerda na segunda esquina. O cinema fica à sua esquerda.', 'cinema'),
      r('Siga recto. Está enfrente de la panadería, cerca de la esquina.', 'Siga reto. Fica em frente à padaria, perto da esquina.', 'bank'),
      r('Siga recto. Está enfrente del banco.', 'Siga reto. Fica em frente ao banco.', 'bakery'),
    ],
  },
  indoors: {
    about: 'Shopping, hotel e aeroporto: pasillo, piso, elevador, escalera mecánica, a planta baja e o "Siga o caminho" dentro de um shopping.',
    places: {
      'info-desk': 'el mostrador de información', cafe: 'la cafetería', restroom: 'el baño', drugstore: 'la farmacia', bookstore: 'la librería', 'shoe-store': 'la zapatería',
      escalator: 'la escalera mecánica', elevator: 'el elevador', 'food-court': 'el patio de comidas', 'clothing-store': 'la tienda de ropa', 'movie-theater': 'el cine', 'phone-store': 'la tienda de celulares',
    },
    words: [
      w('el pasillo', 'o corredor', '🚶'), w('el piso', 'o andar (na Espanha, também "apartamento")', '🏢'), w('la planta baja', 'o térreo', '🟫'),
      w('el primer piso', 'o primeiro andar', '1️⃣'), w('el segundo piso', 'o segundo andar', '2️⃣'), w('arriba', 'lá em cima', '⬆️'),
      w('abajo', 'lá embaixo', '⬇️'), w('el sótano', 'o subsolo, o porão', '🕳️'), w('el elevador', 'o elevador (também: el ascensor)', '🛗'),
      w('la escalera mecánica', 'a escada rolante', '🔼'), w('las escaleras', 'as escadas', '🪜'), w('la entrada', 'a entrada', '🏬'),
      w('la salida', 'a saída', '🏃'), w('el baño', 'o banheiro (na Espanha, el servicio)', '🚻'), w('el mostrador de información', 'o balcão de informações', 'ℹ️'),
      w('la recepción', 'a recepção', '🛎️'), w('el vestíbulo', 'o saguão', '🛋️'), w('la habitación', 'o quarto (de hotel)', '🛏️'),
      w('la puerta', 'a porta', '🚪'), w('la segunda puerta a la izquierda', 'a segunda porta à esquerda', '👈'), w('al fondo del pasillo', 'no fundo do corredor', '🔚'),
      w('suba', 'suba', '⏫'), w('baje', 'desça', '⏬'), w('tome el elevador', 'pegue o elevador', '👆'),
      w('la puerta de embarque', 'o portão de embarque', '🛫'), w('la recogida de equipaje', 'a esteira de bagagens', '🧳'), w('el patio de comidas', 'a praça de alimentação', '🍔'),
      w('Disculpe, ¿dónde está el baño?', 'Com licença, onde fica o banheiro?', '🙋'), w('¿En qué piso está?', 'Fica em que andar?', '❓'),
      w('¿Hay elevador?', 'Tem elevador?', '🤔'),
    ],
    routes: [
      r('Siga recto. El mostrador de información está a su izquierda.', 'Siga reto. O balcão de informações fica à sua esquerda.', 'info-desk'),
      r('Siga recto. La cafetería está a su derecha, antes del primer pasillo.', 'Siga reto. O café fica à sua direita, antes do primeiro corredor.', 'cafe'),
      r('Siga recto. Está enfrente del mostrador de información.', 'Siga reto. Fica em frente ao balcão de informações.', 'cafe'),
      r('Doble a la derecha en el primer pasillo. El baño está a su derecha.', 'Vire à direita no primeiro corredor. O banheiro fica à sua direita.', 'restroom'),
      r('Doble a la derecha en el primer pasillo. La farmacia está a su izquierda.', 'Vire à direita no primeiro corredor. A farmácia fica à sua esquerda.', 'drugstore'),
      r('Doble a la izquierda en el primer pasillo. La librería está a su derecha.', 'Vire à esquerda no primeiro corredor. A livraria fica à sua direita.', 'bookstore'),
      r('Doble a la izquierda en el primer pasillo. La zapatería está a su izquierda.', 'Vire à esquerda no primeiro corredor. A loja de sapatos fica à sua esquerda.', 'shoe-store'),
      r('Pase el primer pasillo. La escalera mecánica está a su derecha.', 'Passe o primeiro corredor. A escada rolante fica à sua direita.', 'escalator'),
      r('Pase el primer pasillo. El elevador está a su izquierda, enfrente de la escalera mecánica.', 'Passe o primeiro corredor. O elevador fica à sua esquerda, em frente à escada rolante.', 'elevator'),
      r('¿Quiere subir? Pase el primer pasillo y tome el elevador, a su izquierda.', 'Quer subir? Passe o primeiro corredor e pegue o elevador, à sua esquerda.', 'elevator'),
      r('Vaya hasta el fondo del pasillo. Allí está el patio de comidas.', 'Vá até o fundo do corredor. A praça de alimentação fica lá.', 'food-court'),
      r('Doble a la derecha en el segundo pasillo. La tienda de ropa está a su derecha.', 'Vire à direita no segundo corredor. A loja de roupas fica à sua direita.', 'clothing-store'),
      r('Doble a la derecha en el segundo pasillo. El cine está a su izquierda, enfrente de la tienda de ropa.', 'Vire à direita no segundo corredor. O cinema fica à sua esquerda, em frente à loja de roupas.', 'movie-theater'),
      r('Doble a la izquierda en el segundo pasillo. La tienda de celulares está a su izquierda.', 'Vire à esquerda no segundo corredor. A loja de celulares fica à sua esquerda.', 'phone-store'),
    ],
  },
  streets: {
    about: 'Cruce, pase el semáforo, camine dos cuadras, la rotonda, pontos de referência ("siga hasta ver la iglesia") e o "Siga o caminho" no centro da cidade.',
    places: {
      'parking-lot': 'el estacionamiento', 'flower-shop': 'la floristería', church: 'la iglesia', library: 'la biblioteca', 'police-station': 'la comisaría', 'fire-station': 'los bomberos',
      hospital: 'el hospital', mall: 'el centro comercial', laundromat: 'la lavandería', 'pizza-place': 'la pizzería', 'ice-cream-shop': 'la heladería', square: 'la plaza',
    },
    words: [
      w('cruce la calle', 'atravesse a rua', '🚸'), w('pase por', 'passe por', '⏭️'), w('siga caminando', 'continue andando', '▶️'),
      w('hasta ver', 'até ver', '👀'), w('tome la primera a la derecha', 'pegue a primeira à direita', '↗️'), w('tome la segunda a la izquierda', 'pegue a segunda à esquerda', '↖️'),
      w('dos cuadras', 'duas quadras', '🏘️'), w('el cruce', 'o cruzamento', '✖️'), w('la rotonda', 'a rotatória (também: la glorieta)', '🔄'),
      w('el punto de referencia', 'o ponto de referência', '📌'), w('del otro lado de la calle', 'do outro lado da rua', '🔀'), w('a la vuelta de la esquina', 'logo depois da esquina', '↪️'),
      w('en la esquina de', 'na esquina de', '🔲'), w('el puente', 'a ponte', '🌉'), w('la plaza', 'a praça', '⛲'),
      w('el estacionamiento', 'o estacionamento (na Espanha, el aparcamiento)', '🅿️'), w('la gasolinera', 'o posto de gasolina', '🛢️'), w('la calle de un solo sentido', 'a rua de mão única', '⛔'),
      w('el callejón sin salida', 'o beco sem saída', '🚫'), w('el peatón', 'o pedestre', '🚶‍♂️'), w('el letrero', 'a placa, o letreiro', '🪧'),
      w('la señal de alto', 'a placa de pare (na Espanha, stop)', '🛑'), w('el edificio', 'o prédio', '🏙️'), w('la comisaría', 'a delegacia', '🚓'),
      w('siga por esta calle', 'siga por esta rua', '👣'), w('No tiene pérdida.', 'Não tem como errar.', '👌'), w('Está a cinco minutos a pie.', 'Fica a cinco minutos a pé.', '⏱️'),
      w('Estoy perdido.', 'Estou perdido. (mulher: perdida)', '😵'), w('¿Me lo puede mostrar en el mapa?', 'Pode me mostrar no mapa?', '🗺️'), w('¿Se puede ir a pie?', 'Dá para ir a pé?', '👟'),
    ],
    routes: [
      r('Pase el semáforo. El hospital está a su izquierda.', 'Passe o semáforo. O hospital fica à sua esquerda.', 'hospital'),
      r('Pase el semáforo y siga caminando. El centro comercial está a su derecha, enfrente del hospital.', 'Passe o semáforo e continue andando. O shopping fica à sua direita, em frente ao hospital.', 'mall'),
      r('Camine una cuadra y doble a la derecha en el semáforo. La comisaría está a su derecha.', 'Ande uma quadra e vire à direita no semáforo. A delegacia fica à sua direita.', 'police-station'),
      r('Doble a la derecha en el semáforo. Los bomberos están a su izquierda, enfrente de la comisaría.', 'Vire à direita no semáforo. Os bombeiros ficam à sua esquerda, em frente à delegacia.', 'fire-station'),
      r('Tome la primera a la izquierda. La iglesia está a su izquierda.', 'Pegue a primeira à esquerda. A igreja fica à sua esquerda.', 'church'),
      r('Tome la primera a la izquierda. La biblioteca está a su derecha, enfrente de la iglesia.', 'Pegue a primeira à esquerda. A biblioteca fica à sua direita, em frente à igreja.', 'library'),
      r('Camine dos cuadras y doble a la derecha. La pizzería está a su derecha.', 'Ande duas quadras e vire à direita. A pizzaria fica à sua direita.', 'pizza-place'),
      r('Tome la segunda a la derecha. La heladería está a su izquierda.', 'Pegue a segunda à direita. A sorveteria fica à sua esquerda.', 'ice-cream-shop'),
      r('Tome la segunda a la izquierda. La lavandería está a su izquierda.', 'Pegue a segunda à esquerda. A lavanderia fica à sua esquerda.', 'laundromat'),
      r('Siga por esta calle hasta el final. No tiene pérdida: va a ver la plaza.', 'Siga por esta rua até o fim. Não tem como errar: o senhor vai ver a praça.', 'square'),
      r('No cruce la calle. El estacionamiento está a su izquierda, antes del semáforo.', 'Não atravesse a rua. O estacionamento fica à sua esquerda, antes do semáforo.', 'parking-lot'),
      r('La floristería está en esta calle, a su derecha, antes del semáforo.', 'A floricultura fica nesta rua, à sua direita, antes do semáforo.', 'flower-shop'),
      r('Siga hasta ver el hospital. El centro comercial está del otro lado de la calle.', 'Siga até ver o hospital. O shopping fica do outro lado da rua.', 'mall'),
      r('Siga hasta ver el centro comercial y tome la próxima a la derecha. La pizzería está a su derecha.', 'Siga até ver o shopping e pegue a próxima à direita. A pizzaria fica à sua direita.', 'pizza-place'),
      r('Camine dos cuadras. La heladería está a la vuelta de la esquina, a la derecha, enfrente de la pizzería.', 'Ande duas quadras. A sorveteria fica logo depois da esquina, à direita, em frente à pizzaria.', 'ice-cream-shop'),
    ],
  },
  transport: {
    about: 'Taxi, autobús e metro: falar com o motorista, pagar o boleto, contar paradas, hacer transbordo e o "Siga o caminho" num mapa de metrô.',
    places: {
      airport: 'Aeropuerto', museum: 'Museo', central: 'Central', market: 'Mercado', stadium: 'Estadio', university: 'Universidad', park: 'Parque', harbor: 'Puerto', beach: 'Playa',
    },
    intro: 'Você está no 📍, na estação Aeropuerto. A linha vermelha (línea roja) vai para os lados e a azul (línea azul) para cima e para baixo. Siga as instruções e toque na estação onde você desce.',
    words: [
      w('el metro', 'o metrô (em Buenos Aires, el subte)', '🚇'), w('la línea del metro', 'a linha do metrô', '〰️'), w('la estación', 'a estação', '🚉'),
      w('la parada', 'a parada', '🚏'), w('el andén', 'a plataforma', '🧍'), w('el boleto', 'o bilhete (na Espanha, el billete)', '🎫'),
      w('la tarifa', 'a tarifa', '💵'), w('el torniquete', 'a catraca', '🚧'), w('hacer transbordo', 'fazer baldeação', '🔃'),
      w('en dirección a', 'sentido, em direção a', '⤴️'), w('subir al autobús', 'subir no ônibus', '🆙'), w('bajarse del autobús', 'descer do ônibus', '🚪'),
      w('la próxima parada', 'a próxima parada', '⏭️'), w('la última parada', 'a última parada', '🔚'), w('el conductor', 'o motorista (também: el chofer)', '🚌'),
      w('el taxista', 'o taxista', '🚕'), w('el taxímetro', 'o taxímetro', '📟'), w('la propina', 'a gorjeta (não é suborno!)', '🪙'),
      w('la hora pico', 'a hora do rush (na Espanha, la hora punta)', '⏰'), w('el horario', 'a tabela de horários', '🗓️'), w('ida y vuelta', 'ida e volta', '🔄'),
      w('solo ida', 'só ida', '➡️'), w('Lléveme a esta dirección, por favor.', 'Me leve a este endereço, por favor.', '📍'), w('¿Me puede dejar aquí?', 'Pode me deixar aqui?', '✋'),
      w('Quédese con el cambio.', 'Fique com o troco.', '💰'), w('¿Este autobús va al centro?', 'Este ônibus vai para o centro?', '❓'), w('¿Qué línea va al aeropuerto?', 'Qual linha vai para o aeroporto?', '✈️'),
      w('¿Cuánto cuesta el boleto?', 'Quanto custa a passagem?', '💲'), w('¿Dónde hago el transbordo?', 'Onde eu faço baldeação?', '🙋'), w('¿Está ocupado este asiento?', 'Este lugar está ocupado?', '💺'),
    ],
    routes: [
      r('Tome la línea roja en dirección a Estadio y bájese en la primera parada.', 'Pegue a linha vermelha sentido Estadio e desça na primeira parada.', 'museum'),
      r('Tome la línea roja en dirección a Estadio y bájese en la segunda parada.', 'Pegue a linha vermelha sentido Estadio e desça na segunda parada.', 'central'),
      r('Tome la línea roja en dirección a Estadio y bájese en la tercera parada.', 'Pegue a linha vermelha sentido Estadio e desça na terceira parada.', 'market'),
      r('Tome la línea roja en dirección a Estadio. Quédese en el tren hasta el final de la línea.', 'Pegue a linha vermelha sentido Estadio. Fique no trem até o fim da linha.', 'stadium'),
      r('Tome la línea roja y bájese una parada después de Central.', 'Pegue a linha vermelha e desça uma parada depois da Central.', 'market'),
      r('Tome la línea roja en dirección a Estadio. Bájese una parada antes de Central.', 'Pegue a linha vermelha sentido Estadio. Desça uma parada antes da Central.', 'museum'),
      r('No haga transbordo. Tome la línea roja en dirección a Estadio y bájese en la penúltima parada.', 'Não faça baldeação. Pegue a linha vermelha sentido Estadio e desça na penúltima parada.', 'market'),
      r('Tome la línea roja hasta Central. Haga transbordo a la línea azul en dirección a Universidad y bájese en la primera parada.', 'Pegue a linha vermelha até a Central. Faça baldeação para a linha azul sentido Universidad e desça na primeira parada.', 'park'),
      r('Tome la línea roja en dirección a Estadio. En Central, cambie a la línea azul en dirección a Universidad y bájese en la segunda parada.', 'Pegue a linha vermelha sentido Estadio. Na Central, troque para a linha azul sentido Universidad e desça na segunda parada.', 'university'),
      r('En Central, cambie a la línea azul en dirección a Playa. Bájese en la próxima parada.', 'Na Central, troque para a linha azul sentido Playa. Desça na próxima parada.', 'harbor'),
      r('En Central, cambie a la línea azul en dirección a Playa y bájese en la última parada.', 'Na Central, troque para a linha azul sentido Playa e desça na última parada.', 'beach'),
      r('Vaya dos paradas en la línea roja, haga transbordo a la línea azul y siga una parada en dirección a Playa.', 'Ande duas paradas na linha vermelha, faça baldeação para a linha azul e siga uma parada sentido Playa.', 'harbor'),
      r('Vaya hasta Central, haga transbordo a la línea azul y siga hasta el final, en dirección a Playa.', 'Vá até a Central, faça baldeação para a linha azul e siga até o fim, sentido Playa.', 'beach'),
      r('Tome la línea roja hasta Central y después la línea azul, una parada en dirección a Universidad.', 'Pegue a linha vermelha até a Central e depois a linha azul, uma parada sentido Universidad.', 'park'),
    ],
  },
  gps: {
    about: 'Metros e quilômetros, saídas, faixas, "manténgase a la derecha", "recalculando" e o "Siga o caminho" numa rodovia, só ouvindo, como num GPS de verdade.',
    places: { hotel: 'el hotel', outlet: 'el centro comercial', stadium: 'el estadio', beach: 'la playa', airport: 'el aeropuerto', 'rest-area': 'el área de descanso', downtown: 'el centro' },
    words: [
      w('en cien metros', 'em cem metros', '📏'), w('en un kilómetro', 'em um quilômetro', '1️⃣'), w('en medio kilómetro', 'em meio quilômetro', '½'),
      w('la próxima salida', 'a próxima saída', '⏭️'), w('tome la salida dos', 'pegue a saída 2', '2️⃣'), w('la carretera', 'a estrada', '🛣️'),
      w('la autopista', 'a rodovia, a via expressa', '🚗'), w('el carril', 'a faixa (da pista)', '🛤️'), w('el carril izquierdo', 'a faixa da esquerda', '⬅️'),
      w('manténgase a la izquierda', 'mantenha-se à esquerda', '↖️'), w('manténgase a la derecha', 'mantenha-se à direita', '↗'), w('incorpórese a la autopista', 'entre na rodovia', '🔀'),
      w('haga un cambio de sentido', 'faça o retorno (também: dé vuelta en U)', '↩️'), w('la rampa de acceso', 'a alça de acesso', '➰'), w('el peaje', 'o pedágio (no México, la caseta)', '💳'),
      w('el límite de velocidad', 'o limite de velocidade', '🔢'), w('continúe tres kilómetros', 'siga por três quilômetros', '▶️'), w('Su destino está a la derecha.', 'Seu destino fica à direita.', '🏠'),
      w('Ha llegado a su destino.', 'Você chegou ao seu destino.', '✅'), w('Recalculando.', 'Recalculando.', '🔄'), w('el atasco', 'o engarrafamento (também: el embotellamiento)', '🚦'),
      w('la calle cortada', 'a rua interditada', '🚧'), w('el arcén', 'o acostamento (no México, el acotamiento)', '🦺'), w('el paso elevado', 'o viaduto', '🌉'),
      w('el túnel', 'o túnel', '🚇'), w('el área de descanso', 'a área de descanso', '🅿️'), w('reduzca la velocidad', 'reduza a velocidade', '🐢'),
      w('diríjase al norte', 'siga para o norte', '⬆️'), w('la bifurcación', 'a bifurcação', '🍴'), w('la glorieta', 'a rotatória (também: la rotonda)', '⭕'),
    ],
    routes: [
      r('En cien metros, tome la salida uno y gire a la derecha. Su destino está a la derecha.', 'Em cem metros, pegue a saída 1 e vire à direita. Seu destino fica à direita.', 'hotel'),
      r('En medio kilómetro, tome la salida uno y gire a la izquierda.', 'Em meio quilômetro, pegue a saída 1 e vire à esquerda.', 'outlet'),
      r('Tome la primera salida. Al final de la rampa, gire a la izquierda.', 'Pegue a primeira saída. No fim da alça, vire à esquerda.', 'outlet'),
      r('Use el carril derecho para tomar la salida uno. Después, gire a la derecha.', 'Use a faixa da direita para pegar a saída 1. Depois, vire à direita.', 'hotel'),
      r('Continúe tres kilómetros por la autopista. Tome la salida dos y manténgase a la izquierda en la bifurcación.', 'Siga por três quilômetros na rodovia. Pegue a saída 2 e mantenha-se à esquerda na bifurcação.', 'stadium'),
      r('En un kilómetro, tome la salida dos. Después, manténgase a la derecha. Su destino está a la derecha.', 'Em um quilômetro, pegue a saída 2. Depois, mantenha-se à direita. Seu destino fica à direita.', 'beach'),
      r('Tome la salida dos. En la bifurcación, manténgase a la izquierda.', 'Pegue a saída 2. Na bifurcação, mantenha-se à esquerda.', 'stadium'),
      r('No tome la primera salida. En la segunda salida, manténgase a la derecha en la bifurcación.', 'Não pegue a primeira saída. Na segunda saída, mantenha-se à direita na bifurcação.', 'beach'),
      r('Siga por la autopista y pase las salidas uno y dos. Tome la salida tres a la izquierda.', 'Siga pela rodovia e passe as saídas 1 e 2. Pegue a saída 3 à esquerda.', 'airport'),
      r('Recalculando. Tome la salida tres a la izquierda y siga las señales hacia el aeropuerto.', 'Recalculando. Pegue a saída 3 à esquerda e siga as placas para o aeroporto.', 'airport'),
      r('Después de la salida dos, tome la próxima salida a la derecha.', 'Depois da saída 2, pegue a próxima saída à direita.', 'rest-area'),
      r('Tome la salida tres y manténgase a la derecha. El área de descanso está más adelante.', 'Pegue a saída 3 e mantenha-se à direita. A área de descanso fica mais à frente.', 'rest-area'),
      r('Continúe recto cinco kilómetros. No tome ninguna salida. Ha llegado al centro.', 'Siga reto por cinco quilômetros. Não pegue nenhuma saída. Você chegou ao centro.', 'downtown'),
      r('Quédese en el carril izquierdo y continúe hasta el final de la autopista.', 'Fique na faixa da esquerda e siga até o fim da rodovia.', 'downtown'),
    ],
  },
}
