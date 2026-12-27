import type { DirectionWord, Route } from '../trail.ts'

// The directions trail in the Italian course: the five challenges and the maps of the English one
// (../trail.ts), with their own words, routes and place names. The instructions use Lei, as a
// stranger in the street would: giri, continui, prenda.

const w = (en: string, pt: string, emoji: string): DirectionWord => ({ en, pt, emoji })
const r = (text: string, pt: string, to: string): Route => ({ text, pt, to })

export interface ItalianChallenge {
  about: string
  words: DirectionWord[]
  routes: Route[]
  /** Italian name of each place of the map, by place id. */
  places: Record<string, string>
  /** Replaces the text above the map when the English one names something in English. */
  intro?: string
}

export const ITALIAN_CHALLENGES: Record<string, ItalianChallenge> = {
  words: {
    about: 'A sinistra, a destra, sempre dritto, la via, il semaforo, accanto, di fronte… e o primeiro "Siga o caminho" num bairro pequeno.',
    places: {
      bakery: 'il panificio', bank: 'la banca', supermarket: 'il supermercato', school: 'la scuola', pharmacy: 'la farmacia', 'post-office': "l'ufficio postale",
      museum: 'il museo', hotel: "l'albergo", cinema: 'il cinema', 'bus-stop': "la fermata dell'autobus", restaurant: 'il ristorante', park: 'il parco',
    },
    words: [
      w('a sinistra', 'à esquerda', '⬅️'), w('a destra', 'à direita', '➡️'), w('sempre dritto', 'sempre reto, em frente', '⬆️'),
      w('giri a sinistra', 'vire à esquerda', '↰'), w('giri a destra', 'vire à direita', '↱'), w('continui dritto', 'siga reto', '🚶'),
      w('torni indietro', 'volte para trás', '↩️'), w('si fermi', 'pare', '✋'), w("l'angolo della strada", 'a esquina', '📐'),
      w('il quartiere', 'o bairro', '🏘️'), w('la via', 'a rua (no endereço: via Roma)', '🛣️'), w('il viale', 'a avenida, com árvores', '🌳'),
      w('le strisce pedonali', 'a faixa de pedestres', '🦓'), w('il semaforo', 'o semáforo', '🚦'), w('il marciapiede', 'a calçada', '🚶‍♀️'),
      w('accanto a', 'ao lado de', '👫'), w('di fronte a', 'em frente a (do outro lado)', '↔️'), w('fra', 'entre (ou tra, igual)', '↕️'),
      w('davanti a', 'na frente de', '🔜'), w('dietro', 'atrás de', '🔙'), w('alla Sua sinistra', 'à sua esquerda', '👈'),
      w('alla Sua destra', 'à sua direita', '👉'), w('in fondo alla strada', 'no fim da rua', '🔚'), w('vicino', 'perto', '📍'),
      w('lontano', 'longe', '🗺️'), w('la prima strada', 'a primeira rua', '1️⃣'), w('la seconda strada', 'a segunda rua', '2️⃣'),
      w("Scusi, dov'è la banca?", 'Com licença, onde fica o banco?', '🙋'), w('Come arrivo al parco, per favore?', 'Como eu chego ao parque, por favor?', '❓'),
      w('È lontano?', 'Fica longe?', '🤔'),
    ],
    routes: [
      r('Continui dritto. Il panificio è alla Sua sinistra.', 'Siga reto. A padaria fica à sua esquerda.', 'bakery'),
      r('Continui dritto. La banca è alla Sua destra, prima della prima strada.', 'Siga reto. O banco fica à sua direita, antes da primeira rua.', 'bank'),
      r('Prenda la prima strada a destra. La farmacia è alla Sua destra.', 'Pegue a primeira rua à direita. A farmácia fica à sua direita.', 'pharmacy'),
      r("Prenda la prima strada a destra. L'ufficio postale è alla Sua sinistra.", 'Pegue a primeira rua à direita. O correio fica à sua esquerda.', 'post-office'),
      r('Prenda la prima strada a sinistra. La scuola è alla Sua destra.', 'Pegue a primeira rua à esquerda. A escola fica à sua direita.', 'school'),
      r('Prenda la prima strada a sinistra. Il supermercato è alla Sua sinistra.', 'Pegue a primeira rua à esquerda. O supermercado fica à sua esquerda.', 'supermarket'),
      r("Vada sempre dritto e superi la prima strada. L'albergo è alla Sua destra.", 'Vá sempre reto e passe a primeira rua. O hotel fica à sua direita.', 'hotel'),
      r("Superi la prima strada. Il museo è alla Sua sinistra, di fronte all'albergo.", 'Passe a primeira rua. O museu fica à sua esquerda, em frente ao hotel.', 'museum'),
      r('Vada dritto fino in fondo alla strada. Vedrà il parco.', 'Vá reto até o fim da rua. O senhor vai ver o parque.', 'park'),
      r("Prenda la seconda strada a destra. La fermata dell'autobus è alla Sua destra.", 'Pegue a segunda rua à direita. O ponto de ônibus fica à sua direita.', 'bus-stop'),
      r("Prenda la seconda strada a destra. Il ristorante è alla Sua sinistra, di fronte alla fermata dell'autobus.", 'Pegue a segunda rua à direita. O restaurante fica à sua esquerda, em frente ao ponto de ônibus.', 'restaurant'),
      r('Prenda la seconda strada a sinistra. Il cinema è alla Sua sinistra.', 'Pegue a segunda rua à esquerda. O cinema fica à sua esquerda.', 'cinema'),
      r("Continui dritto. È di fronte al panificio, vicino all'angolo.", 'Siga reto. Fica em frente à padaria, perto da esquina.', 'bank'),
      r('Continui dritto. È di fronte alla banca.', 'Siga reto. Fica em frente ao banco.', 'bakery'),
    ],
  },
  indoors: {
    about: 'Shopping, hotel e aeroporto: il corridoio, il piano, l\'ascensore, la scala mobile, il piano terra e o "Siga o caminho" dentro de um shopping.',
    places: {
      'info-desk': 'il punto informazioni', cafe: 'il bar', restroom: 'il bagno', drugstore: 'la farmacia', bookstore: 'la libreria', 'shoe-store': 'il negozio di scarpe',
      escalator: 'la scala mobile', elevator: "l'ascensore", 'food-court': 'i ristoranti', 'clothing-store': 'il negozio di vestiti', 'movie-theater': 'il cinema', 'phone-store': 'il negozio di telefoni',
    },
    words: [
      w('il corridoio', 'o corredor', '🚶'), w('il piano', 'o andar (e também o piano!)', '🏢'), w('il piano terra', 'o térreo', '🟫'),
      w('al primo piano', 'no primeiro andar', '1️⃣'), w('al secondo piano', 'no segundo andar', '2️⃣'), w('di sopra', 'lá em cima', '⬆️'),
      w('di sotto', 'lá embaixo', '⬇️'), w('il seminterrato', 'o subsolo', '🕳️'), w("l'ascensore", 'o elevador', '🛗'),
      w('la scala mobile', 'a escada rolante', '🔼'), w('le scale', 'a escada', '🪜'), w("l'ingresso", 'a entrada', '🏬'),
      w("l'uscita", 'a saída', '🏃'), w('il bagno', 'o banheiro', '🚻'), w('il punto informazioni', 'o balcão de informações', 'ℹ️'),
      w('la reception', 'a recepção do hotel', '🛎️'), w("l'atrio", 'o saguão', '🛋️'), w('la camera', 'o quarto (de hotel)', '🛏️'),
      w('la porta', 'a porta', '🚪'), w('la seconda porta a sinistra', 'a segunda porta à esquerda', '👈'), w('in fondo al corridoio', 'no fundo do corredor', '🔚'),
      w('salga', 'suba', '⏫'), w('scenda', 'desça', '⏬'), w("prenda l'ascensore", 'pegue o elevador', '👆'),
      w("l'uscita d'imbarco", 'o portão de embarque (nas placas, gate)', '🛫'), w('il ritiro bagagli', 'a esteira de bagagens', '🧳'), w('il centro commerciale', 'o shopping', '🛍️'),
      w("Scusi, dov'è il bagno?", 'Com licença, onde fica o banheiro?', '🙋'), w('A che piano è?', 'Fica em que andar?', '❓'),
      w("C'è un ascensore?", 'Tem elevador?', '🤔'),
    ],
    routes: [
      r('Vada dritto. Il punto informazioni è alla Sua sinistra.', 'Vá reto. O balcão de informações fica à sua esquerda.', 'info-desk'),
      r('Vada dritto. Il bar è alla Sua destra, prima del primo corridoio.', 'Vá reto. O café fica à sua direita, antes do primeiro corredor.', 'cafe'),
      r('Vada dritto. È di fronte al punto informazioni.', 'Vá reto. Fica em frente ao balcão de informações.', 'cafe'),
      r('Prenda il primo corridoio a destra. Il bagno è alla Sua destra.', 'Pegue o primeiro corredor à direita. O banheiro fica à sua direita.', 'restroom'),
      r('Prenda il primo corridoio a destra. La farmacia è alla Sua sinistra.', 'Pegue o primeiro corredor à direita. A farmácia fica à sua esquerda.', 'drugstore'),
      r('Prenda il primo corridoio a sinistra. La libreria è alla Sua destra.', 'Pegue o primeiro corredor à esquerda. A livraria fica à sua direita.', 'bookstore'),
      r('Prenda il primo corridoio a sinistra. Il negozio di scarpe è alla Sua sinistra.', 'Pegue o primeiro corredor à esquerda. A loja de sapatos fica à sua esquerda.', 'shoe-store'),
      r('Superi il primo corridoio. La scala mobile è alla Sua destra.', 'Passe o primeiro corredor. A escada rolante fica à sua direita.', 'escalator'),
      r("Superi il primo corridoio. L'ascensore è alla Sua sinistra, di fronte alla scala mobile.", 'Passe o primeiro corredor. O elevador fica à sua esquerda, em frente à escada rolante.', 'elevator'),
      r("Vuole salire? Superi il primo corridoio e prenda l'ascensore, alla Sua sinistra.", 'O senhor quer subir? Passe o primeiro corredor e pegue o elevador, à sua esquerda.', 'elevator'),
      r('Vada fino in fondo al corridoio. I ristoranti sono lì.', 'Vá até o fundo do corredor. Os restaurantes ficam lá.', 'food-court'),
      r('Prenda il secondo corridoio a destra. Il negozio di vestiti è alla Sua destra.', 'Pegue o segundo corredor à direita. A loja de roupas fica à sua direita.', 'clothing-store'),
      r('Prenda il secondo corridoio a destra. Il cinema è alla Sua sinistra, di fronte al negozio di vestiti.', 'Pegue o segundo corredor à direita. O cinema fica à sua esquerda, em frente à loja de roupas.', 'movie-theater'),
      r('Prenda il secondo corridoio a sinistra. Il negozio di telefoni è alla Sua sinistra.', 'Pegue o segundo corredor à esquerda. A loja de celulares fica à sua esquerda.', 'phone-store'),
    ],
  },
  streets: {
    about: 'Attraversi, dopo il semaforo, la seconda a sinistra, la rotonda, pontos de referência ("fino alla chiesa") e o "Siga o caminho" no centro da cidade.',
    places: {
      'parking-lot': 'il parcheggio', 'flower-shop': 'il fioraio', church: 'la chiesa', library: 'la biblioteca', 'police-station': 'il commissariato', 'fire-station': 'i pompieri',
      hospital: "l'ospedale", mall: 'il centro commerciale', laundromat: 'la lavanderia', 'pizza-place': 'la pizzeria', 'ice-cream-shop': 'la gelateria', square: 'la piazza',
    },
    words: [
      w('attraversi la strada', 'atravesse a rua', '🚸'), w('passi davanti a', 'passe em frente a', '⏭️'), w('continui a camminare', 'continue andando', '▶️'),
      w('fino a', 'até', '👀'), w('prenda la prima a destra', 'pegue a primeira à direita', '↗️'), w('prenda la seconda a sinistra', 'pegue a segunda à esquerda', '↖️'),
      w('a due strade da qui', 'a duas ruas daqui', '🏘️'), w("l'incrocio", 'o cruzamento', '✖️'), w('la rotonda', 'a rotatória', '🔄'),
      w('il punto di riferimento', 'o ponto de referência', '📌'), w("dall'altra parte della strada", 'do outro lado da rua', '🔀'), w("subito dopo l'angolo", 'logo depois da esquina', '↪️'),
      w("all'angolo con", 'na esquina com', '🔲'), w('il ponte', 'a ponte', '🌉'), w('la piazza', 'a praça', '⛲'),
      w('il parcheggio', 'o estacionamento', '🅿️'), w('il distributore', 'o posto de gasolina (il benzinaio)', '🛢️'), w('la strada a senso unico', 'a rua de mão única', '⛔'),
      w('il vicolo cieco', 'o beco sem saída', '🚫'), w('il pedone', 'o pedestre', '🚶‍♂️'), w('il cartello', 'a placa', '🪧'),
      w('lo stop', 'a placa de pare', '🛑'), w('il palazzo', 'o prédio (e também o palácio)', '🏙️'), w('il commissariato', 'a delegacia', '🚓'),
      w('segua questa strada', 'siga esta rua', '👣'), w('Non può sbagliare.', 'Não tem como errar.', '👌'), w('È a cinque minuti a piedi.', 'Fica a cinco minutos a pé.', '⏱️'),
      w('Mi sono perso.', 'Eu me perdi. (mulher: mi sono persa)', '😵'), w('Me lo può mostrare sulla mappa?', 'O senhor pode me mostrar no mapa?', '🗺️'), w('Ci si arriva a piedi?', 'Dá para chegar a pé?', '👟'),
    ],
    routes: [
      r("Superi il semaforo. L'ospedale è alla Sua sinistra.", 'Passe o semáforo. O hospital fica à sua esquerda.', 'hospital'),
      r("Superi il semaforo e continui a camminare. Il centro commerciale è alla Sua destra, di fronte all'ospedale.", 'Passe o semáforo e continue andando. O shopping fica à sua direita, em frente ao hospital.', 'mall'),
      r('Cammini fino al semaforo e giri a destra. Il commissariato è alla Sua destra.', 'Ande até o semáforo e vire à direita. A delegacia fica à sua direita.', 'police-station'),
      r('Al semaforo giri a destra. I pompieri sono alla Sua sinistra, di fronte al commissariato.', 'No semáforo, vire à direita. Os bombeiros ficam à sua esquerda, em frente à delegacia.', 'fire-station'),
      r('Prenda la prima a sinistra. La chiesa è alla Sua sinistra.', 'Pegue a primeira à esquerda. A igreja fica à sua esquerda.', 'church'),
      r('Prenda la prima a sinistra. La biblioteca è alla Sua destra, di fronte alla chiesa.', 'Pegue a primeira à esquerda. A biblioteca fica à sua direita, em frente à igreja.', 'library'),
      r('Prenda la seconda a destra. La pizzeria è alla Sua destra.', 'Pegue a segunda à direita. A pizzaria fica à sua direita.', 'pizza-place'),
      r('Prenda la seconda a destra. La gelateria è alla Sua sinistra.', 'Pegue a segunda à direita. A sorveteria fica à sua esquerda.', 'ice-cream-shop'),
      r('Prenda la seconda a sinistra. La lavanderia è alla Sua sinistra.', 'Pegue a segunda à esquerda. A lavanderia fica à sua esquerda.', 'laundromat'),
      r('Segua questa strada fino in fondo. Troverà la piazza, non può sbagliare.', 'Siga esta rua até o fim. O senhor vai achar a praça, não tem como errar.', 'square'),
      r('Non attraversi. Il parcheggio è alla Sua sinistra, prima del semaforo.', 'Não atravesse. O estacionamento fica à sua esquerda, antes do semáforo.', 'parking-lot'),
      r('Il fioraio è in questa strada, alla Sua destra, prima del semaforo.', 'A floricultura fica nesta rua, à sua direita, antes do semáforo.', 'flower-shop'),
      r("Vada fino all'ospedale. Il centro commerciale è dall'altra parte della strada.", 'Vá até o hospital. O shopping fica do outro lado da rua.', 'mall'),
      r('Arrivi al centro commerciale e prenda la prossima a destra. La pizzeria è alla Sua destra.', 'Chegue ao shopping e pegue a próxima à direita. A pizzaria fica à sua direita.', 'pizza-place'),
      r("Continui dritto e prenda la seconda a destra. La gelateria è subito dopo l'angolo, di fronte alla pizzeria.", 'Siga reto e pegue a segunda à direita. A sorveteria fica logo depois da esquina, em frente à pizzaria.', 'ice-cream-shop'),
    ],
  },
  transport: {
    about: 'Taxi, autobus e metro: falar com o motorista, comprar il biglietto, contar paradas, cambiare linea e o "Siga o caminho" num mapa de metrô.',
    places: {
      airport: 'Aeroporto', museum: 'Museo', central: 'Stazione Centrale', market: 'Mercato', stadium: 'Stadio', university: 'Università', park: 'Parco', harbor: 'Porto', beach: 'Spiaggia',
    },
    intro: 'Você está no 📍, na estação Aeroporto. A linha vermelha (linea rossa) vai para os lados e a azul (linea blu) para cima e para baixo. Siga as instruções e toque na estação onde você desce.',
    words: [
      w('la metropolitana', 'o metrô (la metro)', '🚇'), w('la linea della metro', 'a linha do metrô', '〰️'), w('la stazione', 'a estação', '🚉'),
      w('la fermata', 'a parada, o ponto', '🚏'), w('il binario', 'a plataforma, o trilho', '🧍'), w('il biglietto', 'o bilhete, a passagem', '🎫'),
      w('la tariffa', 'a tarifa', '💵'), w('la stazione dei treni', 'a estação de trem', '🚂'), w('cambiare linea', 'fazer baldeação', '🔃'),
      w('in direzione', 'sentido, em direção a', '⤴️'), w("salire sull'autobus", 'subir no ônibus', '🆙'), w("scendere dall'autobus", 'descer do ônibus', '🚪'),
      w('la prossima fermata', 'a próxima parada', '⏭️'), w('il capolinea', 'o ponto final', '🔚'), w("l'autista", 'o motorista', '🚌'),
      w('la coincidenza', 'a conexão (de trem ou voo)', '🔁'), w('il tassametro', 'o taxímetro', '📟'), w('la mancia', 'a gorjeta', '🪙'),
      w("l'ora di punta", 'a hora do rush', '⏰'), w("l'orario", 'o horário', '🗓️'), w('un biglietto di andata e ritorno', 'uma passagem de ida e volta', '🔄'),
      w('un biglietto di sola andata', 'uma passagem só de ida', '➡️'), w('A questo indirizzo, per favore.', 'Para este endereço, por favor.', '📍'), w('Mi può lasciare qui?', 'O senhor pode me deixar aqui?', '✋'),
      w('Tenga il resto.', 'Fique com o troco.', '💰'), w('Questo autobus va in centro?', 'Este ônibus vai para o centro?', '❓'), w("Quale linea va all'aeroporto?", 'Qual linha vai para o aeroporto?', '✈️'),
      w('Quanto costa il biglietto?', 'Quanto custa a passagem?', '💲'), w('Dove devo cambiare?', 'Onde eu faço baldeação?', '🙋'), w('È libero questo posto?', 'Este lugar está livre?', '💺'),
    ],
    routes: [
      r('Prenda la linea rossa in direzione Stadio e scenda alla prima fermata.', 'Pegue a linha vermelha sentido Stadio e desça na primeira parada.', 'museum'),
      r('Prenda la linea rossa in direzione Stadio e scenda alla seconda fermata.', 'Pegue a linha vermelha sentido Stadio e desça na segunda parada.', 'central'),
      r('Prenda la linea rossa in direzione Stadio e scenda alla terza fermata.', 'Pegue a linha vermelha sentido Stadio e desça na terceira parada.', 'market'),
      r('Prenda la linea rossa in direzione Stadio. Resti sul treno fino al capolinea.', 'Pegue a linha vermelha sentido Stadio. Fique no trem até o ponto final.', 'stadium'),
      r('Prenda la linea rossa e scenda una fermata dopo Stazione Centrale.', 'Pegue a linha vermelha e desça uma parada depois da Stazione Centrale.', 'market'),
      r('Prenda la linea rossa in direzione Stadio. Scenda una fermata prima di Stazione Centrale.', 'Pegue a linha vermelha sentido Stadio. Desça uma parada antes da Stazione Centrale.', 'museum'),
      r('Non cambi linea. Prenda la rossa in direzione Stadio e scenda alla penultima fermata.', 'Não faça baldeação. Pegue a vermelha sentido Stadio e desça na penúltima parada.', 'market'),
      r('Prenda la linea rossa fino a Stazione Centrale. Cambi con la linea blu in direzione Università e scenda alla prima fermata.', 'Pegue a linha vermelha até a Stazione Centrale. Troque para a linha azul sentido Università e desça na primeira parada.', 'park'),
      r('Prenda la linea rossa in direzione Stadio. A Stazione Centrale cambi con la linea blu in direzione Università e scenda alla seconda fermata.', 'Pegue a linha vermelha sentido Stadio. Na Stazione Centrale, troque para a linha azul sentido Università e desça na segunda parada.', 'university'),
      r('A Stazione Centrale cambi con la linea blu in direzione Spiaggia. Scenda alla prossima fermata.', 'Na Stazione Centrale, troque para a linha azul sentido Spiaggia. Desça na próxima parada.', 'harbor'),
      r('A Stazione Centrale cambi con la linea blu in direzione Spiaggia e vada fino al capolinea.', 'Na Stazione Centrale, troque para a linha azul sentido Spiaggia e vá até o ponto final.', 'beach'),
      r('Faccia due fermate sulla linea rossa, cambi con la blu e faccia una fermata in direzione Spiaggia.', 'Ande duas paradas na linha vermelha, troque para a azul e ande uma parada sentido Spiaggia.', 'harbor'),
      r('Arrivi a Stazione Centrale, passi alla linea blu e resti fino alla fine, in direzione Spiaggia.', 'Chegue à Stazione Centrale, passe para a linha azul e fique até o fim, sentido Spiaggia.', 'beach'),
      r('Prenda la linea rossa fino a Stazione Centrale e poi la linea blu, una fermata in direzione Università.', 'Pegue a linha vermelha até a Stazione Centrale e depois a linha azul, uma parada sentido Università.', 'park'),
    ],
  },
  gps: {
    about: 'Metros e quilômetros, saídas, faixas, "mantenga la destra", "ricalcolo del percorso" e o "Siga o caminho" numa rodovia, só ouvindo, como num GPS de verdade.',
    places: { hotel: "l'albergo", outlet: "l'outlet", stadium: 'lo stadio', beach: 'la spiaggia', airport: "l'aeroporto", 'rest-area': "l'area di servizio", downtown: 'il centro' },
    words: [
      w('tra cento metri', 'em cem metros', '📏'), w('tra un chilometro', 'em um quilômetro', '1️⃣'), w('tra cinquecento metri', 'em quinhentos metros', '5️⃣'),
      w('la prossima uscita', 'a próxima saída', '⏭️'), w("prenda l'uscita due", 'pegue a saída 2', '2️⃣'), w('la strada statale', 'a estrada', '🛣️'),
      w("l'autostrada", 'a rodovia com pedágio (feminino!)', '🚗'), w('la corsia', 'a faixa (da pista)', '🛤️'), w('la corsia di sinistra', 'a faixa da esquerda', '⬅️'),
      w('mantenga la sinistra', 'mantenha-se à esquerda', '↖️'), w('mantenga la destra', 'mantenha-se à direita', '↗'), w('si immetta in autostrada', 'entre na rodovia', '🔀'),
      w('faccia inversione appena possibile', 'faça o retorno assim que puder', '↩️'), w('lo svincolo', 'a alça de acesso, o trevo', '➰'), w('il casello', 'o pedágio (a cabine)', '💳'),
      w('il limite di velocità', 'o limite de velocidade', '🔢'), w('prosegua per tre chilometri', 'siga por três quilômetros', '▶️'), w('La Sua destinazione è sulla destra.', 'Seu destino fica à direita.', '🏠'),
      w('È arrivato a destinazione.', 'O senhor chegou ao destino.', '✅'), w('Ricalcolo del percorso.', 'Recalculando a rota.', '🔄'), w("l'ingorgo", 'o engarrafamento', '🚦'),
      w('la strada chiusa', 'a rua interditada', '🚧'), w("la corsia d'emergenza", 'o acostamento', '🦺'), w('il cavalcavia', 'o viaduto', '🌉'),
      w('la galleria', 'o túnel (e também a galeria de arte)', '🚇'), w("l'area di servizio", 'o posto com restaurante na rodovia', '🅿️'), w('rallenti', 'reduza a velocidade', '🐢'),
      w('si diriga verso nord', 'siga para o norte', '⬆️'), w('il bivio', 'a bifurcação', '🍴'), w('alla rotonda, prenda la seconda uscita', 'na rotatória, pegue a segunda saída', '⭕'),
    ],
    routes: [
      r("Tra cento metri, prenda l'uscita uno e giri a destra. La Sua destinazione è sulla destra.", 'Em cem metros, pegue a saída 1 e vire à direita. Seu destino fica à direita.', 'hotel'),
      r("Tra cinquecento metri, prenda l'uscita uno, poi giri a sinistra.", 'Em quinhentos metros, pegue a saída 1 e depois vire à esquerda.', 'outlet'),
      r('Prenda la prima uscita. Alla fine dello svincolo, giri a sinistra.', 'Pegue a primeira saída. No fim da alça, vire à esquerda.', 'outlet'),
      r("Si metta nella corsia di destra per l'uscita uno. Poi giri a destra.", 'Vá para a faixa da direita para a saída 1. Depois, vire à direita.', 'hotel'),
      r("Prosegua in autostrada per tre chilometri. Prenda l'uscita due e al bivio mantenga la sinistra.", 'Siga na rodovia por três quilômetros. Pegue a saída 2 e, na bifurcação, mantenha-se à esquerda.', 'stadium'),
      r("Tra un chilometro, prenda l'uscita due. Poi mantenga la destra. La Sua destinazione è sulla destra.", 'Em um quilômetro, pegue a saída 2. Depois, mantenha-se à direita. Seu destino fica à direita.', 'beach'),
      r("Prenda l'uscita due. Al bivio, mantenga la sinistra.", 'Pegue a saída 2. Na bifurcação, mantenha-se à esquerda.', 'stadium'),
      r('Non prenda la prima uscita. Alla seconda uscita, mantenga la destra al bivio.', 'Não pegue a primeira saída. Na segunda saída, mantenha-se à direita na bifurcação.', 'beach'),
      r("Resti in autostrada e superi le uscite uno e due. Prenda l'uscita tre a sinistra.", 'Fique na rodovia e passe as saídas 1 e 2. Pegue a saída 3 à esquerda.', 'airport'),
      r("Ricalcolo del percorso. Prenda l'uscita tre a sinistra e segua i cartelli per l'aeroporto.", 'Recalculando a rota. Pegue a saída 3 à esquerda e siga as placas para o aeroporto.', 'airport'),
      r("Dopo l'uscita due, prenda la prossima uscita a destra.", 'Depois da saída 2, pegue a próxima saída à direita.', 'rest-area'),
      r("Prenda l'uscita tre e mantenga la destra. L'area di servizio è poco più avanti.", 'Pegue a saída 3 e mantenha-se à direita. A área de serviço fica um pouco mais à frente.', 'rest-area'),
      r('Prosegua dritto per cinque chilometri. Non prenda nessuna uscita. È arrivato in centro.', 'Siga reto por cinco quilômetros. Não pegue nenhuma saída. O senhor chegou ao centro.', 'downtown'),
      r("Resti nella corsia di sinistra e continui fino alla fine dell'autostrada.", 'Fique na faixa da esquerda e siga até o fim da rodovia.', 'downtown'),
    ],
  },
}
