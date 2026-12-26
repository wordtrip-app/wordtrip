import type { DirectionWord, Route } from '../trail.ts'

// The directions trail in the French course: the five challenges and the maps of the English one
// (../trail.ts), with their own words, routes and place names. The French don't count city blocks:
// they count streets, traffic lights and minutes on foot. Where Quebec says it another way, the
// translation tells it.

const w = (en: string, pt: string, emoji: string): DirectionWord => ({ en, pt, emoji })
const r = (text: string, pt: string, to: string): Route => ({ text, pt, to })

export interface FrenchChallenge {
  about: string
  words: DirectionWord[]
  routes: Route[]
  /** French name of each place of the map, by place id. */
  places: Record<string, string>
  /** Replaces the text above the map when the English one names something in English. */
  intro?: string
}

export const FRENCH_CHALLENGES: Record<string, FrenchChallenge> = {
  words: {
    about: 'À gauche, à droite, tout droit, la rue, le feu, à côté, en face… e o primeiro "Siga o caminho" num bairro pequeno.',
    places: {
      bakery: 'la boulangerie', bank: 'la banque', supermarket: 'le supermarché', school: "l'école", pharmacy: 'la pharmacie', 'post-office': 'la poste',
      museum: 'le musée', hotel: "l'hôtel", cinema: 'le cinéma', 'bus-stop': "l'arrêt de bus", restaurant: 'le restaurant', park: 'le parc',
    },
    words: [
      w('à gauche', 'à esquerda', '⬅️'), w('à droite', 'à direita', '➡️'), w('tout droit', 'reto, sempre em frente (o t do fim não soa)', '⬆️'),
      w('tournez à gauche', 'vire à esquerda', '↰'), w('tournez à droite', 'vire à direita', '↱'), w('continuez tout droit', 'siga reto', '🚶'),
      w('faites demi-tour', 'dê meia-volta', '↩️'), w('arrêtez-vous', 'pare', '✋'), w('le coin de la rue', 'a esquina', '📐'),
      w('le quartier', 'o bairro', '🏘️'), w('la rue', 'a rua', '🛣️'), w("l'avenue", 'a avenida', '🛤️'),
      w('le passage piéton', 'a faixa de pedestres', '🦓'), w('le feu rouge', 'o semáforo (no Quebec, la lumière)', '🚦'), w('le trottoir', 'a calçada', '🚶‍♀️'),
      w('à côté de', 'ao lado de', '👫'), w('en face de', 'em frente a (do outro lado)', '↔️'), w('entre', 'entre', '↕️'),
      w('devant', 'na frente de', '🔜'), w('derrière', 'atrás de', '🔙'), w('sur votre gauche', 'à sua esquerda', '👈'),
      w('sur votre droite', 'à sua direita', '👉'), w('au bout de la rue', 'no fim da rua', '🔚'), w('près', 'perto', '📍'),
      w('loin', 'longe', '🗺️'), w('la première rue', 'a primeira rua', '1️⃣'), w('la deuxième rue', 'a segunda rua', '2️⃣'),
      w('Pardon, où est la banque ?', 'Com licença, onde fica o banco?', '🙋'), w('Pour aller au parc, s\'il vous plaît ?', 'Como eu chego ao parque, por favor?', '❓'),
      w("C'est loin ?", 'Fica longe?', '🤔'),
    ],
    routes: [
      r('Continuez tout droit. La boulangerie est sur votre gauche.', 'Siga reto. A padaria fica à sua esquerda.', 'bakery'),
      r('Continuez tout droit. La banque est sur votre droite, avant la première rue.', 'Siga reto. O banco fica à sua direita, antes da primeira rua.', 'bank'),
      r('Prenez la première rue à droite. La pharmacie est sur votre droite.', 'Pegue a primeira rua à direita. A farmácia fica à sua direita.', 'pharmacy'),
      r('Prenez la première rue à droite. La poste est sur votre gauche.', 'Pegue a primeira rua à direita. O correio fica à sua esquerda.', 'post-office'),
      r("Prenez la première rue à gauche. L'école est sur votre droite.", 'Pegue a primeira rua à esquerda. A escola fica à sua direita.', 'school'),
      r('Prenez la première rue à gauche. Le supermarché est sur votre gauche.', 'Pegue a primeira rua à esquerda. O supermercado fica à sua esquerda.', 'supermarket'),
      r("Continuez tout droit et passez la première rue. L'hôtel est sur votre droite.", 'Siga reto e passe a primeira rua. O hotel fica à sua direita.', 'hotel'),
      r("Passez la première rue. Le musée est sur votre gauche, en face de l'hôtel.", 'Passe a primeira rua. O museu fica à sua esquerda, em frente ao hotel.', 'museum'),
      r("Allez tout droit jusqu'au bout de la rue. Vous allez voir le parc.", 'Vá reto até o fim da rua. O senhor vai ver o parque.', 'park'),
      r("Prenez la deuxième rue à droite. L'arrêt de bus est sur votre droite.", 'Pegue a segunda rua à direita. O ponto de ônibus fica à sua direita.', 'bus-stop'),
      r("Prenez la deuxième rue à droite. Le restaurant est sur votre gauche, en face de l'arrêt de bus.", 'Pegue a segunda rua à direita. O restaurante fica à sua esquerda, em frente ao ponto de ônibus.', 'restaurant'),
      r('Prenez la deuxième rue à gauche. Le cinéma est sur votre gauche.', 'Pegue a segunda rua à esquerda. O cinema fica à sua esquerda.', 'cinema'),
      r("Continuez tout droit. C'est en face de la boulangerie, près du coin.", 'Siga reto. Fica em frente à padaria, perto da esquina.', 'bank'),
      r("Continuez tout droit. C'est en face de la banque.", 'Siga reto. Fica em frente ao banco.', 'bakery'),
    ],
  },
  indoors: {
    about: 'Shopping, hotel e aeroporto: le couloir, l\'étage, l\'ascenseur, l\'escalator, le rez-de-chaussée e o "Siga o caminho" dentro de um shopping.',
    places: {
      'info-desk': "l'accueil", cafe: 'le café', restroom: 'les toilettes', drugstore: 'la pharmacie', bookstore: 'la librairie', 'shoe-store': 'le magasin de chaussures',
      escalator: "l'escalator", elevator: "l'ascenseur", 'food-court': 'les restaurants', 'clothing-store': 'le magasin de vêtements', 'movie-theater': 'le cinéma', 'phone-store': 'le magasin de téléphones',
    },
    words: [
      w('le couloir', 'o corredor', '🚶'), w("l'étage", 'o andar', '🏢'), w('le rez-de-chaussée', 'o térreo', '🟫'),
      w('au premier étage', 'no primeiro andar', '1️⃣'), w('au deuxième étage', 'no segundo andar', '2️⃣'), w('en haut', 'lá em cima (o h não liga: "ã ô")', '⬆️'),
      w('en bas', 'lá embaixo', '⬇️'), w('le sous-sol', 'o subsolo', '🕳️'), w("l'ascenseur", 'o elevador', '🛗'),
      w("l'escalator", 'a escada rolante', '🔼'), w("l'escalier", 'a escada', '🪜'), w("l'entrée", 'a entrada (no cardápio também, a primeira comida)', '🏬'),
      w('la sortie', 'a saída', '🏃'), w('les toilettes', 'o banheiro (sempre no plural; no Quebec também la toilette)', '🚻'), w("l'accueil", 'o balcão de informações, a recepção', 'ℹ️'),
      w('la réception', 'a recepção do hotel', '🛎️'), w('le hall', 'o saguão', '🛋️'), w('la chambre', 'o quarto (de hotel)', '🛏️'),
      w('la porte', 'a porta', '🚪'), w('la deuxième porte à gauche', 'a segunda porta à esquerda', '👈'), w('au fond du couloir', 'no fundo do corredor', '🔚'),
      w('montez', 'suba', '⏫'), w('descendez', 'desça', '⏬'), w("prenez l'ascenseur", 'pegue o elevador', '👆'),
      w("la porte d'embarquement", 'o portão de embarque', '🛫'), w('le retrait des bagages', 'a esteira de bagagens', '🧳'), w('le centre commercial', 'o shopping (no Quebec, le centre d\'achats)', '🛍️'),
      w('Pardon, où sont les toilettes ?', 'Com licença, onde fica o banheiro?', '🙋'), w("C'est à quel étage ?", 'Fica em que andar?', '❓'),
      w('Il y a un ascenseur ?', 'Tem elevador?', '🤔'),
    ],
    routes: [
      r("Allez tout droit. L'accueil est sur votre gauche.", 'Vá reto. O balcão de informações fica à sua esquerda.', 'info-desk'),
      r('Allez tout droit. Le café est sur votre droite, avant le premier couloir.', 'Vá reto. O café fica à sua direita, antes do primeiro corredor.', 'cafe'),
      r("Allez tout droit. C'est en face de l'accueil.", 'Vá reto. Fica em frente ao balcão de informações.', 'cafe'),
      r('Prenez le premier couloir à droite. Les toilettes sont sur votre droite.', 'Pegue o primeiro corredor à direita. O banheiro fica à sua direita.', 'restroom'),
      r('Prenez le premier couloir à droite. La pharmacie est sur votre gauche.', 'Pegue o primeiro corredor à direita. A farmácia fica à sua esquerda.', 'drugstore'),
      r('Prenez le premier couloir à gauche. La librairie est sur votre droite.', 'Pegue o primeiro corredor à esquerda. A livraria fica à sua direita.', 'bookstore'),
      r('Prenez le premier couloir à gauche. Le magasin de chaussures est sur votre gauche.', 'Pegue o primeiro corredor à esquerda. A loja de sapatos fica à sua esquerda.', 'shoe-store'),
      r("Passez le premier couloir. L'escalator est sur votre droite.", 'Passe o primeiro corredor. A escada rolante fica à sua direita.', 'escalator'),
      r("Passez le premier couloir. L'ascenseur est sur votre gauche, en face de l'escalator.", 'Passe o primeiro corredor. O elevador fica à sua esquerda, em frente à escada rolante.', 'elevator'),
      r("Vous voulez monter ? Passez le premier couloir et prenez l'ascenseur, sur votre gauche.", 'O senhor quer subir? Passe o primeiro corredor e pegue o elevador, à sua esquerda.', 'elevator'),
      r("Allez jusqu'au fond du couloir. Les restaurants sont là.", 'Vá até o fundo do corredor. Os restaurantes ficam lá.', 'food-court'),
      r('Prenez le deuxième couloir à droite. Le magasin de vêtements est sur votre droite.', 'Pegue o segundo corredor à direita. A loja de roupas fica à sua direita.', 'clothing-store'),
      r('Prenez le deuxième couloir à droite. Le cinéma est sur votre gauche, en face du magasin de vêtements.', 'Pegue o segundo corredor à direita. O cinema fica à sua esquerda, em frente à loja de roupas.', 'movie-theater'),
      r('Prenez le deuxième couloir à gauche. Le magasin de téléphones est sur votre gauche.', 'Pegue o segundo corredor à esquerda. A loja de celulares fica à sua esquerda.', 'phone-store'),
    ],
  },
  streets: {
    about: 'Traversez, après le feu, la deuxième à gauche, le rond-point, pontos de referência ("jusqu\'à l\'église") e o "Siga o caminho" no centro da cidade.',
    places: {
      'parking-lot': 'le parking', 'flower-shop': 'le fleuriste', church: "l'église", library: 'la bibliothèque', 'police-station': 'le commissariat', 'fire-station': 'les pompiers',
      hospital: "l'hôpital", mall: 'le centre commercial', laundromat: 'la laverie', 'pizza-place': 'la pizzeria', 'ice-cream-shop': 'le glacier', square: 'la place',
    },
    words: [
      w('traversez la rue', 'atravesse a rua', '🚸'), w('passez devant', 'passe em frente a', '⏭️'), w('continuez à marcher', 'continue andando', '▶️'),
      w("jusqu'à", 'até', '👀'), w('prenez la première à droite', 'pegue a primeira à direita', '↗️'), w('prenez la deuxième à gauche', 'pegue a segunda à esquerda', '↖️'),
      w('à deux rues d\'ici', 'a duas ruas daqui', '🏘️'), w('le carrefour', 'o cruzamento', '✖️'), w('le rond-point', 'a rotatória', '🔄'),
      w('le point de repère', 'o ponto de referência', '📌'), w("de l'autre côté de la rue", 'do outro lado da rua', '🔀'), w('juste après le coin', 'logo depois da esquina', '↪️'),
      w("à l'angle de", 'na esquina de', '🔲'), w('le pont', 'a ponte', '🌉'), w('la place', 'a praça (e também o lugar, o assento)', '⛲'),
      w('le parking', 'o estacionamento (no Quebec, le stationnement)', '🅿️'), w('la station-service', 'o posto de gasolina', '🛢️'), w('la rue à sens unique', 'a rua de mão única', '⛔'),
      w("l'impasse", 'o beco sem saída', '🚫'), w('le piéton', 'o pedestre', '🚶‍♂️'), w('le panneau', 'a placa', '🪧'),
      w('le stop', 'a placa de pare (no Quebec, arrêt)', '🛑'), w('le bâtiment', 'o prédio', '🏙️'), w('le commissariat', 'a delegacia', '🚓'),
      w('suivez cette rue', 'siga esta rua', '👣'), w('Vous ne pouvez pas le rater.', 'Não tem como errar.', '👌'), w("C'est à cinq minutes à pied.", 'Fica a cinco minutos a pé.', '⏱️'),
      w('Je suis perdu.', 'Estou perdido. (mulher: perdue, com o mesmo som)', '😵'), w('Vous pouvez me montrer sur la carte ?', 'O senhor pode me mostrar no mapa?', '🗺️'), w('On peut y aller à pied ?', 'Dá para ir a pé?', '👟'),
    ],
    routes: [
      r("Passez le feu. L'hôpital est sur votre gauche.", 'Passe o semáforo. O hospital fica à sua esquerda.', 'hospital'),
      r("Passez le feu et continuez à marcher. Le centre commercial est sur votre droite, en face de l'hôpital.", 'Passe o semáforo e continue andando. O shopping fica à sua direita, em frente ao hospital.', 'mall'),
      r("Marchez jusqu'au feu et tournez à droite. Le commissariat est sur votre droite.", 'Ande até o semáforo e vire à direita. A delegacia fica à sua direita.', 'police-station'),
      r('Au feu, tournez à droite. Les pompiers sont sur votre gauche, en face du commissariat.', 'No semáforo, vire à direita. Os bombeiros ficam à sua esquerda, em frente à delegacia.', 'fire-station'),
      r("Prenez la première à gauche. L'église est sur votre gauche.", 'Pegue a primeira à esquerda. A igreja fica à sua esquerda.', 'church'),
      r("Prenez la première à gauche. La bibliothèque est sur votre droite, en face de l'église.", 'Pegue a primeira à esquerda. A biblioteca fica à sua direita, em frente à igreja.', 'library'),
      r('Prenez la deuxième à droite. La pizzeria est sur votre droite.', 'Pegue a segunda à direita. A pizzaria fica à sua direita.', 'pizza-place'),
      r('Prenez la deuxième à droite. Le glacier est sur votre gauche.', 'Pegue a segunda à direita. A sorveteria fica à sua esquerda.', 'ice-cream-shop'),
      r('Prenez la deuxième à gauche. La laverie est sur votre gauche.', 'Pegue a segunda à esquerda. A lavanderia fica à sua esquerda.', 'laundromat'),
      r("Suivez cette rue jusqu'au bout. Vous ne pouvez pas rater la place.", 'Siga esta rua até o fim. Não tem como não ver a praça.', 'square'),
      r('Ne traversez pas. Le parking est sur votre gauche, avant le feu.', 'Não atravesse. O estacionamento fica à sua esquerda, antes do semáforo.', 'parking-lot'),
      r('Le fleuriste est dans cette rue, sur votre droite, avant le feu.', 'A floricultura fica nesta rua, à sua direita, antes do semáforo.', 'flower-shop'),
      r("Allez jusqu'à l'hôpital. Le centre commercial est de l'autre côté de la rue.", 'Vá até o hospital. O shopping fica do outro lado da rua.', 'mall'),
      r("Allez jusqu'au centre commercial et prenez la prochaine à droite. La pizzeria est sur votre droite.", 'Vá até o shopping e pegue a próxima à direita. A pizzaria fica à sua direita.', 'pizza-place'),
      r('Continuez tout droit et prenez la deuxième à droite. Le glacier est juste après le coin, en face de la pizzeria.', 'Siga reto e pegue a segunda à direita. A sorveteria fica logo depois da esquina, em frente à pizzaria.', 'ice-cream-shop'),
    ],
  },
  transport: {
    about: 'Taxi, bus e métro: falar com o motorista, comprar o ticket, contar estações, changer de ligne e o "Siga o caminho" num mapa de metrô.',
    places: {
      airport: 'Aéroport', museum: 'Musée', central: 'Gare Centrale', market: 'Marché', stadium: 'Stade', university: 'Université', park: 'Parc', harbor: 'Port', beach: 'Plage',
    },
    intro: 'Você está no 📍, na estação Aéroport. A linha vermelha (ligne rouge) vai para os lados e a azul (ligne bleue) para cima e para baixo. Siga as instruções e toque na estação onde você desce.',
    words: [
      w('le métro', 'o metrô', '🚇'), w('la ligne de métro', 'a linha do metrô', '〰️'), w('la station', 'a estação (de metrô)', '🚉'),
      w("l'arrêt", 'a parada, o ponto', '🚏'), w('le quai', 'a plataforma', '🧍'), w('le ticket', 'o bilhete (de metrô ou ônibus)', '🎫'),
      w('le tarif', 'a tarifa', '💵'), w('la gare', 'a estação de trem', '🚂'), w('changer de ligne', 'fazer baldeação', '🔃'),
      w('en direction de', 'sentido, em direção a', '⤴️'), w('monter dans le bus', 'subir no ônibus', '🆙'), w('descendre du bus', 'descer do ônibus', '🚪'),
      w('la prochaine station', 'a próxima estação', '⏭️'), w('le terminus', 'o ponto final', '🔚'), w('le chauffeur', 'o motorista', '🚌'),
      w('la correspondance', 'a conexão, a baldeação', '🔁'), w('le compteur', 'o taxímetro', '📟'), w('le pourboire', 'a gorjeta', '🪙'),
      w("l'heure de pointe", 'a hora do rush', '⏰'), w("l'horaire", 'o horário', '🗓️'), w('un aller-retour', 'uma passagem de ida e volta', '🔄'),
      w('un aller simple', 'uma passagem só de ida', '➡️'), w('À cette adresse, s\'il vous plaît.', 'Para este endereço, por favor.', '📍'), w('Vous pouvez me laisser ici ?', 'O senhor pode me deixar aqui?', '✋'),
      w('Gardez la monnaie.', 'Fique com o troco.', '💰'), w('Ce bus va au centre-ville ?', 'Este ônibus vai para o centro?', '❓'), w("Quelle ligne va à l'aéroport ?", 'Qual linha vai para o aeroporto?', '✈️'),
      w('Combien coûte le ticket ?', 'Quanto custa a passagem?', '💲'), w('Où est-ce que je change ?', 'Onde eu faço baldeação?', '🙋'), w('Cette place est libre ?', 'Este lugar está livre?', '💺'),
    ],
    routes: [
      r('Prenez la ligne rouge en direction de Stade et descendez à la première station.', 'Pegue a linha vermelha sentido Stade e desça na primeira estação.', 'museum'),
      r('Prenez la ligne rouge en direction de Stade et descendez à la deuxième station.', 'Pegue a linha vermelha sentido Stade e desça na segunda estação.', 'central'),
      r('Prenez la ligne rouge en direction de Stade et descendez à la troisième station.', 'Pegue a linha vermelha sentido Stade e desça na terceira estação.', 'market'),
      r("Prenez la ligne rouge en direction de Stade. Restez dans le train jusqu'au terminus.", 'Pegue a linha vermelha sentido Stade. Fique no trem até o ponto final.', 'stadium'),
      r('Prenez la ligne rouge et descendez une station après Gare Centrale.', 'Pegue a linha vermelha e desça uma estação depois da Gare Centrale.', 'market'),
      r('Prenez la ligne rouge en direction de Stade. Descendez une station avant Gare Centrale.', 'Pegue a linha vermelha sentido Stade. Desça uma estação antes da Gare Centrale.', 'museum'),
      r("Ne changez pas de ligne. Prenez la ligne rouge en direction de Stade et descendez à l'avant-dernière station.", 'Não faça baldeação. Pegue a linha vermelha sentido Stade e desça na penúltima estação.', 'market'),
      r("Prenez la ligne rouge jusqu'à Gare Centrale. Changez pour la ligne bleue en direction d'Université et descendez à la première station.", 'Pegue a linha vermelha até a Gare Centrale. Troque para a linha azul sentido Université e desça na primeira estação.', 'park'),
      r("Prenez la ligne rouge en direction de Stade. À Gare Centrale, changez pour la ligne bleue en direction d'Université et descendez à la deuxième station.", 'Pegue a linha vermelha sentido Stade. Na Gare Centrale, troque para a linha azul sentido Université e desça na segunda estação.', 'university'),
      r('À Gare Centrale, changez pour la ligne bleue en direction de Plage. Descendez à la prochaine station.', 'Na Gare Centrale, troque para a linha azul sentido Plage. Desça na próxima estação.', 'harbor'),
      r("À Gare Centrale, changez pour la ligne bleue en direction de Plage et allez jusqu'au terminus.", 'Na Gare Centrale, troque para a linha azul sentido Plage e vá até o ponto final.', 'beach'),
      r('Faites deux stations sur la ligne rouge, changez pour la ligne bleue et faites une station en direction de Plage.', 'Ande duas estações na linha vermelha, troque para a linha azul e ande uma estação sentido Plage.', 'harbor'),
      r("Allez jusqu'à Gare Centrale, prenez la correspondance pour la ligne bleue et restez jusqu'au bout, en direction de Plage.", 'Vá até a Gare Centrale, pegue a conexão para a linha azul e fique até o fim, sentido Plage.', 'beach'),
      r("Prenez la ligne rouge jusqu'à Gare Centrale, puis la ligne bleue, une station en direction d'Université.", 'Pegue a linha vermelha até a Gare Centrale e depois a linha azul, uma estação sentido Université.', 'park'),
    ],
  },
  gps: {
    about: 'Metros e quilômetros, saídas, faixas, "restez à droite", "recalcul de l\'itinéraire" e o "Siga o caminho" numa rodovia, só ouvindo, como num GPS de verdade.',
    places: { hotel: "l'hôtel", outlet: 'le centre commercial', stadium: 'le stade', beach: 'la plage', airport: "l'aéroport", 'rest-area': "l'aire de repos", downtown: 'le centre-ville' },
    words: [
      w('dans cent mètres', 'em cem metros', '📏'), w('dans un kilomètre', 'em um quilômetro', '1️⃣'), w('dans cinq cents mètres', 'em quinhentos metros', '5️⃣'),
      w('la prochaine sortie', 'a próxima saída', '⏭️'), w('prenez la sortie deux', 'pegue a saída 2', '2️⃣'), w('la route', 'a estrada', '🛣️'),
      w("l'autoroute", 'a rodovia', '🚗'), w('la voie', 'a faixa (da pista)', '🛤️'), w('la voie de gauche', 'a faixa da esquerda', '⬅️'),
      w('restez à gauche', 'mantenha-se à esquerda', '↖️'), w('restez à droite', 'mantenha-se à direita', '↗'), w("rejoignez l'autoroute", 'entre na rodovia', '🔀'),
      w('faites demi-tour dès que possible', 'faça o retorno assim que puder', '↩️'), w("la bretelle d'accès", 'a alça de acesso', '➰'), w('le péage', 'o pedágio', '💳'),
      w('la limite de vitesse', 'o limite de velocidade', '🔢'), w('continuez sur trois kilomètres', 'siga por três quilômetros', '▶️'), w('Votre destination est sur la droite.', 'Seu destino fica à direita.', '🏠'),
      w('Vous êtes arrivé.', 'Você chegou.', '✅'), w("Recalcul de l'itinéraire.", 'Recalculando a rota.', '🔄'), w('le bouchon', 'o engarrafamento (e também a rolha!)', '🚦'),
      w('la rue barrée', 'a rua interditada', '🚧'), w("la bande d'arrêt d'urgence", 'o acostamento', '🦺'), w('le viaduc', 'o viaduto', '🌉'),
      w('le tunnel', 'o túnel', '🚇'), w("l'aire de repos", 'a área de descanso (no Quebec, la halte routière)', '🅿️'), w('ralentissez', 'reduza a velocidade', '🐢'),
      w('dirigez-vous vers le nord', 'siga para o norte', '⬆️'), w('la bifurcation', 'a bifurcação', '🍴'), w('au rond-point, prenez la deuxième sortie', 'na rotatória, pegue a segunda saída', '⭕'),
    ],
    routes: [
      r('Dans cent mètres, prenez la sortie un et tournez à droite. Votre destination est sur la droite.', 'Em cem metros, pegue a saída 1 e vire à direita. Seu destino fica à direita.', 'hotel'),
      r('Dans cinq cents mètres, prenez la sortie un, puis tournez à gauche.', 'Em quinhentos metros, pegue a saída 1 e depois vire à esquerda.', 'outlet'),
      r('Prenez la première sortie. Au bout de la bretelle, tournez à gauche.', 'Pegue a primeira saída. No fim da alça, vire à esquerda.', 'outlet'),
      r('Prenez la voie de droite pour la sortie un. Ensuite, tournez à droite.', 'Pegue a faixa da direita para a saída 1. Depois, vire à direita.', 'hotel'),
      r("Continuez sur l'autoroute pendant trois kilomètres. Prenez la sortie deux et restez à gauche à la bifurcation.", 'Siga na rodovia por três quilômetros. Pegue a saída 2 e mantenha-se à esquerda na bifurcação.', 'stadium'),
      r('Dans un kilomètre, prenez la sortie deux. Ensuite, restez à droite. Votre destination est sur la droite.', 'Em um quilômetro, pegue a saída 2. Depois, mantenha-se à direita. Seu destino fica à direita.', 'beach'),
      r('Prenez la sortie deux. À la bifurcation, restez à gauche.', 'Pegue a saída 2. Na bifurcação, mantenha-se à esquerda.', 'stadium'),
      r('Ne prenez pas la première sortie. À la deuxième sortie, restez à droite à la bifurcation.', 'Não pegue a primeira saída. Na segunda saída, mantenha-se à direita na bifurcação.', 'beach'),
      r("Restez sur l'autoroute et passez les sorties un et deux. Prenez la sortie trois à gauche.", 'Fique na rodovia e passe as saídas 1 e 2. Pegue a saída 3 à esquerda.', 'airport'),
      r("Recalcul de l'itinéraire. Prenez la sortie trois à gauche et suivez les panneaux vers l'aéroport.", 'Recalculando a rota. Pegue a saída 3 à esquerda e siga as placas para o aeroporto.', 'airport'),
      r('Après la sortie deux, prenez la prochaine sortie à droite.', 'Depois da saída 2, pegue a próxima saída à direita.', 'rest-area'),
      r("Prenez la sortie trois et restez à droite. L'aire de repos est un peu plus loin.", 'Pegue a saída 3 e mantenha-se à direita. A área de descanso fica um pouco mais à frente.', 'rest-area'),
      r('Continuez tout droit pendant cinq kilomètres. Ne prenez aucune sortie. Vous êtes arrivé au centre-ville.', 'Siga reto por cinco quilômetros. Não pegue nenhuma saída. Você chegou ao centro.', 'downtown'),
      r("Restez sur la voie de gauche et continuez jusqu'au bout de l'autoroute.", 'Fique na faixa da esquerda e siga até o fim da rodovia.', 'downtown'),
    ],
  },
}
