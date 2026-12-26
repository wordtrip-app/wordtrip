import type { DeckItem } from '../deck.ts'
import type { GuideId } from '../guides.ts'

// "Medidas 2" in French: the metric system is the same as in Brazil, so instead of miles this deck
// asks what the measures of daily life are worth: une livre de fraises, un demi, une quinzaine, the
// 24-hour clock, shoe sizes, and the feet and pounds still used in Quebec.

const q = (id: string, guide: GuideId, shown: string, choices: string[], words: string, pt: string, tip?: string): DeckItem =>
  ({ id, shown, choices, words, pt, guide, modes: ['quiz'], ...(tip ? { tip } : {}) })

export const FRENCH_CONVERSIONS: DeckItem[] = [
  // Market
  q('livre', 'weight', 'Na feira, na França, você pede "une livre de fraises". Quanto vem?', ['500 g', '1 kg', '250 g', '100 g'], 'Une livre de fraises, ça fait cinq cents grammes.', 'Uma "livre" de morangos são 500 gramas.', 'une livre = meio quilo; un livre = um livro.'),
  q('demi-livre', 'weight', '"Une demi-livre de beurre" são…', ['250 g', '500 g', '125 g', '1,5 kg'], 'Une demi-livre, c\'est deux cent cinquante grammes.', 'Meia "livre" são 250 gramas.'),
  q('kilo-demi', 'weight', '"Un kilo et demi de pommes" pesa…', ['1,5 kg', '500 g', '1 kg', '2,5 kg'], 'Un kilo et demi, c\'est mille cinq cents grammes.', 'Um quilo e meio são 1.500 gramas.'),
  q('douzaine', 'weight', 'Quantas ostras vêm em "une demi-douzaine d\'huîtres"?', ['6', '12', '10', '2'], 'Une demi-douzaine d\'huîtres, ça fait six huîtres.', 'Meia dúzia de ostras são seis ostras.'),
  q('dizaine', 'weight', '"Une dizaine de croissants" são…', ['uns 10', 'uns 12', 'uns 2', 'uns 100'], 'Une dizaine, c\'est environ dix.', 'Uma "dizaine" são mais ou menos dez.', '-aine quer dizer "mais ou menos": une vingtaine (uns 20), une centaine (uns 100).'),
  q('livre-quebec', 'weight', 'No Quebec, a balança marca em livres. "Une livre" lá tem…', ['uns 450 g', '500 g', '1 kg', '200 g'], 'Au Québec, une livre fait environ quatre cent cinquante grammes.', 'No Quebec, uma libra tem uns 450 gramas.'),
  q('tranche', 'weight', 'Na padaria, "une demi-baguette" é…', ['meia baguete', 'uma baguete e meia', 'duas baguetes', 'uma fatia'], 'Je prends une demi-baguette, s\'il vous plaît.', 'Vou querer meia baguete, por favor.'),
  q('tonne', 'weight', '"Une demi-tonne" são…', ['500 kg', '50 kg', '1.000 kg', '5.000 kg'], 'Une demi-tonne, c\'est cinq cents kilos.', 'Meia tonelada são 500 quilos.'),
  // Drinks
  q('demi', 'volume', 'No bar, você pede "un demi". Chega…', ['um chope de 250 ml', 'meio litro de chope', 'meia garrafa de vinho', 'meio café'], 'Un demi, c\'est une bière de vingt-cinq centilitres.', 'Um "demi" é um chope de 250 ml.', 'Vem de demi-pinte, meia pinta. Meio litro de chope é une pinte.'),
  q('pinte', 'volume', '"Une pinte de bière", na França, tem…', ['500 ml', '250 ml', '1 litro', '2 litros'], 'Une pinte, c\'est un demi-litre de bière.', 'Uma "pinte" é meio litro de chope.'),
  q('bouteille', 'volume', 'A garrafa de vinho marca "75 cl". São…', ['750 ml', '75 ml', '7,5 litros', '1,5 litro'], 'Une bouteille de vin fait soixante-quinze centilitres.', 'Uma garrafa de vinho tem 750 ml.', 'cl = centilitre = 10 ml.'),
  q('pichet', 'volume', '"Un pichet de cinquante" no restaurante é…', ['uma jarra de meio litro de vinho', 'uma jarra de 50 litros', 'um copo de 50 ml', 'um vinho de 50 euros'], 'On prend un pichet de cinquante centilitres.', 'Vamos pedir uma jarra de 500 ml.'),
  // Distance and size
  q('a-pied', 'distance', 'Dizem: "C\'est à cinq minutes à pied". São uns…', ['400 metros', '4 km', '50 metros', '10 km'], 'C\'est à quatre cents mètres d\'ici.', 'Fica a 400 metros daqui.', 'Na França, a distância na rua se diz em minutos ou em metros. Não se conta em quarteirões.'),
  q('autoroute', 'distance', 'Na autoroute francesa o limite é 130 km/h. Com chuva, cai para…', ['110 km/h', '130 km/h', '60 km/h', '150 km/h'], 'Quand il pleut, on roule à cent dix.', 'Quando chove, a gente anda a 110.'),
  q('marathon', 'distance', '"Un semi-marathon" são…', ['uns 21 km', 'uns 42 km', 'uns 10 km', 'uns 5 km'], 'Un semi-marathon fait vingt et un kilomètres.', 'Uma meia maratona tem 21 quilômetros.'),
  q('hectare', 'distance', '"Un hectare de vigne" é mais ou menos…', ['um campo de futebol grande', 'uma quadra de tênis', 'uma sala', 'uma cidade'], 'Un hectare, c\'est dix mille mètres carrés.', 'Um hectare são 10 mil metros quadrados.'),
  q('studio', 'distance', 'O anúncio diz "Studio 18 m²". O apartamento é…', ['um quarto só, bem pequeno', 'uma casa grande', 'três quartos', 'um estúdio de música'], 'J\'habite dans un studio de dix-huit mètres carrés.', 'Eu moro numa quitinete de 18 metros quadrados.'),
  q('pieds', 'length', 'No Quebec, alguém diz: "Je mesure six pieds". Essa pessoa tem…', ['uns 1,83 m', 'uns 1,60 m', 'uns 2,10 m', '6 metros'], 'Six pieds, c\'est un mètre quatre-vingt-trois.', 'Seis pés são um metro e oitenta e três.', 'No Quebec, altura e peso das pessoas vêm em pés e libras.'),
  q('pouces', 'length', 'A TV tem "cinquante-cinq pouces". Un pouce tem…', ['uns 2,5 cm', '1 cm', '10 cm', '30 cm'], 'Un pouce, c\'est deux centimètres et demi.', 'Uma polegada são dois centímetros e meio.', 'le pouce é também o polegar.'),
  q('pointure', 'shoes', 'Você calça 38 no Brasil. Na França, peça…', ['du 40', 'du 38', 'du 36', 'du 42'], 'En France, je fais du quarante.', 'Na França, eu calço 40.', 'A numeração europeia fica dois números acima da brasileira.'),
  q('taille', 'shoes', 'Na loja perguntam: "Vous faites quelle taille ?" Querem saber…', ['o seu tamanho de roupa', 'a sua idade', 'o seu endereço', 'quanto você quer gastar'], 'Je fais du quarante, ou du M.', 'Eu uso 40, ou M.', 'la taille para roupa (e altura); la pointure para sapato.'),
  // Time
  q('quinzaine', 'time', '"Dans quinze jours" quer dizer…', ['daqui a duas semanas', 'daqui a um mês e meio', 'daqui a 5 dias', 'daqui a 15 semanas'], 'On se voit dans quinze jours.', 'A gente se vê daqui a duas semanas.', 'Uma semana são "huit jours" e duas, "quinze jours": o dia de hoje entra na conta.'),
  q('quart-heure', 'time', '"J\'arrive dans un quart d\'heure." A pessoa chega em…', ['15 minutos', '4 horas', '25 minutos', '40 minutos'], 'Un quart d\'heure, c\'est quinze minutes.', 'Um quarto de hora são 15 minutos.'),
  q('trois-quarts', 'time', '"Le trajet dure trois quarts d\'heure." São…', ['45 minutos', '3 horas e 15', '34 minutos', '4 horas'], 'Trois quarts d\'heure, c\'est quarante-cinq minutes.', 'Três quartos de hora são 45 minutos.'),
  q('horaire-24', 'time', 'A passagem marca "Départ : 21 h 30". O trem sai às…', ['nove e meia da noite', 'nove e meia da manhã', 'uma e meia da tarde', 'onze e meia da noite'], 'Le train part à vingt et une heures trente.', 'O trem sai às nove e meia da noite.'),
  q('trimestre', 'time', '"Un trimestre" dura…', ['3 meses', '3 semanas', '3 anos', '30 dias'], 'Un trimestre dure trois mois.', 'Um trimestre dura três meses.'),
  q('siecle', 'time', '"Il y a un demi-siècle" quer dizer…', ['há 50 anos', 'há 100 anos', 'há 5 anos', 'há 500 anos'], 'Un demi-siècle, c\'est cinquante ans.', 'Meio século são 50 anos.'),
  // Temperature
  q('fievre', 'temperature', '"J\'ai trente-neuf de fièvre." A pessoa…', ['está com febre alta', 'está bem', 'tem 39 anos', 'está com frio'], 'Trente-neuf de fièvre, c\'est beaucoup.', '39 de febre é muito.'),
  q('moins-dix', 'temperature', 'Em Montréal: "Il fait moins vingt." O que você veste?', ['roupa de neve: −20 °C', 'casaco leve: 20 °C', 'camiseta: 25 °C', 'roupa de banho: 30 °C'], 'Il fait moins vingt, mets ton manteau.', 'Está fazendo 20 abaixo de zero, põe o casaco.'),
  q('four', 'temperature', 'A receita diz: "Thermostat 6". O forno fica a…', ['180 °C', '60 °C', '6 °C', '300 °C'], 'On met le four à cent quatre-vingts degrés.', 'A gente põe o forno a 180 graus.', 'Cada número do thermostat vale 30 °C: 6 × 30 = 180.'),
]
