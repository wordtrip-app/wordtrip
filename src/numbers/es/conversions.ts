import type { DeckItem } from '../deck.ts'
import type { GuideId } from '../guides.ts'

// "Medidas 2" in Spanish: the metric system is the same as in Brazil, so instead of miles this
// deck asks what the measures of daily life are worth: half a kilo, a fortnight, a city block, shoe
// sizes, and the pounds, gallons and inches still used in part of Latin America.

const q = (id: string, guide: GuideId, shown: string, choices: string[], words: string, pt: string, tip?: string): DeckItem =>
  ({ id, shown, choices, words, pt, guide, modes: ['quiz'], ...(tip ? { tip } : {}) })

export const SPANISH_CONVERSIONS: DeckItem[] = [
  // Market
  q('cuarto-kilo', 'weight', 'Você pede "un cuarto de kilo de queso". Quanto vem?', ['250 g', '400 g', '500 g', '4 kg'], 'Un cuarto de kilo son doscientos cincuenta gramos.', 'Um quarto de quilo são 250 gramas.'),
  q('tres-cuartos', 'weight', '"Tres cuartos de kilo" são…', ['750 g', '300 g', '340 g', '3,4 kg'], 'Tres cuartos de kilo son setecientos cincuenta gramos.', 'Três quartos de quilo são 750 gramas.'),
  q('kilo-medio', 'weight', '"Kilo y medio de papas" pesa…', ['1,5 kg', '500 g', '1 kg', '2,5 kg'], 'Un kilo y medio son mil quinientos gramos.', 'Um quilo e meio são 1.500 gramas.'),
  q('docena', 'weight', 'Quantos ovos vêm em "media docena"?', ['6', '12', '10', '2'], 'Media docena de huevos son seis huevos.', 'Meia dúzia de ovos são seis ovos.'),
  q('libra-col', 'weight', 'Na Colômbia, no mercado, "una libra de café" pesa…', ['500 g', '1 kg', '250 g', '100 g'], 'En Colombia, una libra son quinientos gramos.', 'Na Colômbia, uma libra são 500 gramas.', 'É a libra métrica. Em outros países a libra é a inglesa, de uns 450 g.'),
  q('libra-usa', 'weight', 'Na República Dominicana ou em Porto Rico, "una libra" costuma ter…', ['uns 450 g', '1 kg', '200 g', '2 kg'], 'Una libra son unos cuatrocientos cincuenta gramos.', 'Uma libra são uns 450 gramas.'),
  q('arroba', 'weight', 'Na feira de gado, "una arroba" pesa mais ou menos…', ['11 kg', '1 kg', '50 kg', '100 kg'], 'Una arroba son unos once kilos.', 'Uma arroba são uns 11 quilos.', 'É a arroba espanhola. A do Brasil tem 15 kg. E arroba também é o nome do @.'),
  q('tonelada', 'weight', '"Media tonelada" são…', ['500 kg', '50 kg', '1.000 kg', '5.000 kg'], 'Media tonelada son quinientos kilos.', 'Meia tonelada são 500 quilos.'),
  // Liquids
  q('galon', 'volume', 'No Equador e no Peru, a gasolina é vendida por galón. Um galón tem…', ['uns 3,8 litros', '1 litro', '10 litros', '20 litros'], 'Un galón son casi cuatro litros.', 'Um galão são quase 4 litros.'),
  q('tanque', 'volume', 'Você pôs "diez galones" no motorhome. São mais ou menos…', ['38 litros', '10 litros', '100 litros', '20 litros'], 'Diez galones son unos treinta y ocho litros.', 'Dez galões são uns 38 litros.'),
  q('litro-medio', 'volume', 'A garrafa de "litro y medio" tem…', ['1,5 L', '0,5 L', '2,5 L', '1 L'], 'Una botella de litro y medio tiene mil quinientos mililitros.', 'Uma garrafa de um litro e meio tem 1.500 ml.'),
  q('cana', 'volume', 'Num bar de Madri, "una caña" é uma cerveja de…', ['uns 200 ml, copo pequeno', '1 litro', '600 ml, garrafa', '3 litros, barril'], 'Una caña es un vaso pequeño de cerveza.', 'Uma "caña" é um copo pequeno de cerveja.'),
  // Distance
  q('cuadra', 'distance', 'Em Buenos Aires dizem: "Está a tres cuadras". É perto?', ['Sim, uns 300 metros', 'Não, uns 3 km', 'Não, uns 30 km', 'Sim, uns 3 metros'], 'Tres cuadras son unos trescientos metros.', 'Três quadras são uns 300 metros.', 'cuadra na América Latina; na Espanha, manzana (que também é maçã).'),
  q('manzana', 'distance', 'Em Madri: "El metro está a dos manzanas". Isso quer dizer…', ['duas quadras', 'duas maçãs', 'dois minutos de carro', 'duas estações'], 'En España, una manzana es una cuadra.', 'Na Espanha, "manzana" é um quarteirão.'),
  q('milla', 'distance', 'Em Porto Rico as placas são em quilômetros, mas a velocidade é em millas. 60 millas por hora são…', ['uns 97 km/h', '60 km/h', '30 km/h', '160 km/h'], 'Sesenta millas por hora son casi cien kilómetros por hora.', '60 milhas por hora são quase 100 km/h.'),
  q('maraton', 'distance', '"Media maratón" são…', ['uns 21 km', 'uns 42 km', 'uns 10 km', 'uns 5 km'], 'Media maratón son veintiún kilómetros.', 'Meia maratona são 21 quilômetros.'),
  q('hectarea', 'distance', '"Una hectárea" é mais ou menos…', ['um campo de futebol grande', 'uma quadra de tênis', 'uma sala', 'uma cidade'], 'Una hectárea son diez mil metros cuadrados.', 'Um hectare são 10 mil metros quadrados.'),
  // Length and sizes
  q('pulgada', 'length', 'A tela da TV vem em pulgadas também em espanhol. Uma pulgada tem…', ['uns 2,5 cm', '1 cm', '10 cm', '30 cm'], 'Una pulgada son unos dos centímetros y medio.', 'Uma polegada são uns 2,5 centímetros.'),
  q('pies', 'length', 'O piloto diz: "Volamos a diez mil pies". Isso é…', ['uns 3 km de altura', 'uns 10 km de altura', 'uns 300 m de altura', 'uns 30 km de altura'], 'Diez mil pies son unos tres mil metros.', 'Dez mil pés são uns 3 mil metros.'),
  q('zapatos-es', 'shoes', 'Você calça 38 no Brasil. Na Espanha, peça o número…', ['40', '38', '36', '42'], 'En España uso el cuarenta.', 'Na Espanha eu calço 40.', 'A numeração europeia fica dois números acima da brasileira.'),
  q('zapatos-br', 'shoes', 'O tênis marca 43, numeração europeia. No Brasil é…', ['41', '43', '45', '39'], 'El cuarenta y tres de Europa es el cuarenta y uno de Brasil.', 'O 43 da Europa é o 41 do Brasil.'),
  q('talla', 'shoes', 'Na loja perguntam: "¿Qué talla usas?" Querem saber…', ['o seu tamanho de roupa', 'a sua altura', 'o seu endereço', 'a sua idade'], 'Uso la talla mediana.', 'Eu uso o tamanho médio.', 'talla para roupa; número para calçado.'),
  // Time
  q('quincena', 'time', '"Una quincena" são…', ['15 dias', '5 dias', '50 dias', '15 semanas'], 'Una quincena son quince días.', 'Uma quinzena são 15 dias.', 'Em muitos países o salário também se chama quincena, porque é pago a cada 15 dias.'),
  q('ocho-dias', 'time', '"Dentro de ocho días" quer dizer…', ['daqui a uma semana', 'daqui a um mês', 'daqui a 8 semanas', 'há 8 dias'], 'Nos vemos dentro de ocho días.', 'A gente se vê daqui a uma semana.', 'Contam-se o dia de hoje e o do encontro. "Quince días" são duas semanas.'),
  q('cuarto-hora', 'time', '"Falta un cuarto de hora." Faltam…', ['15 minutos', '4 horas', '25 minutos', '40 minutos'], 'Un cuarto de hora son quince minutos.', 'Um quarto de hora são 15 minutos.'),
  q('trimestre', 'time', '"Un trimestre" dura…', ['3 meses', '3 semanas', '3 anos', '30 dias'], 'Un trimestre son tres meses.', 'Um trimestre são três meses.'),
  q('siglo', 'time', '"Hace medio siglo" quer dizer…', ['há 50 anos', 'há 100 anos', 'há 5 anos', 'há 500 anos'], 'Medio siglo son cincuenta años.', 'Meio século são 50 anos.'),
  q('horario-24', 'time', 'A passagem diz: "Salida: 21:30". O ônibus sai às…', ['nove e meia da noite', 'nove e meia da manhã', 'uma e meia da tarde', 'onze e meia da noite'], 'El autobús sale a las nueve y media de la noche.', 'O ônibus sai às nove e meia da noite.'),
  // Temperature
  q('fiebre', 'temperature', '"Tengo treinta y nueve de fiebre." A pessoa…', ['está com febre alta', 'está bem', 'tem 39 anos', 'está com frio'], 'Treinta y nueve de fiebre es mucho.', '39 de febre é muito.'),
  q('bajo-cero', 'temperature', '"Diez grados bajo cero" em Ushuaia: o que você veste?', ['roupa de neve: −10 °C', 'casaco leve: 10 °C', 'camiseta: 20 °C', 'roupa de banho: 30 °C'], 'Diez grados bajo cero es muchísimo frío.', 'Dez graus abaixo de zero é frio demais.'),
]
