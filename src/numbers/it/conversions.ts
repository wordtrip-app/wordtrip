import type { DeckItem } from '../deck.ts'
import type { GuideId } from '../guides.ts'

// "Medidas 2" in Italian: the metric system is the same as in Brazil, so instead of miles this deck
// asks what the measures of daily life are worth: un etto di prosciutto, una birra media, una
// ventina, the 24-hour clock, il Cinquecento, and shoe and clothes sizes.

const q = (id: string, guide: GuideId, shown: string, choices: string[], words: string, pt: string, tip?: string): DeckItem =>
  ({ id, shown, choices, words, pt, guide, modes: ['quiz'], ...(tip ? { tip } : {}) })

export const ITALIAN_CONVERSIONS: DeckItem[] = [
  // Market
  q('etto', 'weight', 'No balcão dos frios, você pede "un etto di prosciutto". Quanto vem?', ['100 g', '1 kg', '250 g', '10 g'], 'Un etto di prosciutto sono cento grammi.', 'Um "etto" de presunto são 100 gramas.', 'É a medida mais usada na feira italiana: due etti, tre etti e mezzo.'),
  q('etto-mezzo', 'weight', '"Un etto e mezzo di olive" pesa…', ['150 g', '100 g', '500 g', '1,5 kg'], 'Un etto e mezzo sono centocinquanta grammi.', 'Um "etto" e meio são 150 gramas.'),
  q('mezzo-chilo', 'weight', '"Mezzo chilo di pane" são…', ['500 g', '50 g', '1,5 kg', '250 g'], 'Mezzo chilo di pane sono cinque etti.', 'Meio quilo de pão são cinco "etti", 500 gramas.'),
  q('dozzina', 'weight', 'Quantos ovos vêm em "mezza dozzina di uova"?', ['6', '12', '10', '2'], 'Mezza dozzina di uova sono sei uova.', 'Meia dúzia de ovos são seis ovos.'),
  q('ventina', 'weight', '"Una ventina di persone" são…', ['umas 20', 'umas 12', 'umas 200', 'umas 2'], 'Alla festa eravamo una ventina.', 'Na festa éramos uns vinte.', '-ina quer dizer "uns, umas": una decina (uns 10), una trentina (uns 30). Cem é un centinaio.'),
  q('paio', 'weight', '"Un paio di giorni" quer dizer…', ['uns dois dias', 'uns dez dias', 'uma semana', 'um dia só'], 'Torno fra un paio di giorni.', 'Volto daqui a uns dois dias.', 'un paio di serve para pares (un paio di scarpe) e para "uns dois".'),
  q('pasta', 'weight', 'Para quatro pessoas, a receita pede "ottanta grammi di pasta a testa". Ao todo são…', ['320 g', '80 g', '800 g', '160 g'], 'Ottanta grammi a testa, per quattro, fanno più di tre etti.', '80 gramas por pessoa, vezes quatro, dão mais de 300 gramas.', 'a testa = por pessoa, "por cabeça".'),
  q('quintale', 'weight', '"Un quintale di uva" são…', ['100 kg', '15 kg', '1.000 kg', '50 kg'], 'Un quintale di uva sono cento chili.', 'Um quintal de uva são 100 quilos.', 'Nada a ver com o quintal da casa, que é il cortile.'),
  // Drinks
  q('quartino', 'volume', 'No restaurante, "un quartino di rosso" é…', ['uma jarrinha de 250 ml de vinho', 'uma garrafa inteira', 'um copo de 40 ml', 'quatro taças'], 'Un quartino è un quarto di litro di vino.', 'Um "quartino" é um quarto de litro de vinho.', 'O vinho da casa se pede em jarra: un quartino, mezzo litro, un litro.'),
  q('media', 'volume', 'No pub, você pede "una birra media". Chega…', ['um chope de 400 ml', 'um chope de 200 ml', 'um litro de chope', 'uma lata pequena'], 'Una birra media è da quaranta centilitri.', 'Uma cerveja "media" tem 400 ml.', 'La piccola tem uns 200 ml. alla spina = chope, tirado na hora.'),
  q('bottiglia', 'volume', 'A garrafa de vinho marca "75 cl". São…', ['750 ml', '75 ml', '7,5 litros', '1,5 litro'], 'Una bottiglia di vino è da settantacinque centilitri.', 'Uma garrafa de vinho tem 750 ml.', 'cl = centilitro = 10 ml.'),
  q('caffe', 'volume', 'Você pede só "un caffè". Chega…', ['um expresso, uns 30 ml', 'uma caneca de 300 ml', 'meio litro de café', 'um café com leite'], 'Un caffè al bar è un espresso di trenta millilitri.', 'Um café no bar é um expresso de 30 ml.', 'Mais fraco e maior: un caffè lungo ou un americano. Mais curto ainda: ristretto.'),
  // Distance and size
  q('a-piedi', 'distance', 'Dizem: "È a cinque minuti a piedi". São uns…', ['400 metros', '4 km', '50 metros', '10 km'], 'È a quattrocento metri da qui.', 'Fica a 400 metros daqui.'),
  q('autostrada', 'distance', 'Na autostrada o limite é 130 km/h. Com chuva, cai para…', ['110 km/h', '130 km/h', '60 km/h', '150 km/h'], 'Quando piove, in autostrada si va a centodieci.', 'Quando chove, na rodovia se anda a 110.'),
  q('maratona', 'distance', '"Una mezza maratona" são…', ['uns 21 km', 'uns 42 km', 'uns 10 km', 'uns 5 km'], 'Una mezza maratona è di ventun chilometri.', 'Uma meia maratona tem 21 quilômetros.'),
  q('ettaro', 'distance', '"Un ettaro di vigna" é mais ou menos…', ['um campo de futebol grande', 'uma quadra de tênis', 'uma sala', 'uma cidade'], 'Un ettaro sono diecimila metri quadrati.', 'Um hectare são 10 mil metros quadrados.', 'Cuidado: un ettaro é área, un etto são 100 gramas.'),
  q('trilocale', 'distance', 'O anúncio diz "Trilocale 70 m²". O apartamento tem…', ['sala e dois quartos', 'três quartos e sala', 'três banheiros', 'três andares'], 'Un trilocale ha un soggiorno e due camere.', 'Um "trilocale" tem uma sala e dois quartos.', 'Contam-se os cômodos, sem banheiro nem cozinha. Quitinete é un monolocale.'),
  q('pollici', 'length', 'A TV tem "cinquantacinque pollici". Un pollice tem…', ['uns 2,5 cm', '1 cm', '10 cm', '30 cm'], 'Un pollice sono due centimetri e mezzo.', 'Uma polegada são dois centímetros e meio.', 'il pollice é também o polegar.'),
  q('altezza', 'length', 'Alguém diz: "Sono alto uno e ottanta". Essa pessoa mede…', ['1,80 m', '1,08 m', '80 cm', '1,18 m'], 'Uno e ottanta vuol dire un metro e ottanta.', '"Uno e ottanta" quer dizer um metro e oitenta.'),
  q('scarpe', 'shoes', 'Você calça 38 no Brasil. Na Itália, peça…', ['il 40', 'il 38', 'il 36', 'il 42'], 'In Italia porto il quaranta.', 'Na Itália, eu calço 40.', 'A numeração europeia fica dois números acima da brasileira.'),
  q('taglia', 'shoes', 'Na loja perguntam: "Che taglia porta?" Querem saber…', ['o seu tamanho de roupa', 'a sua idade', 'o seu endereço', 'quanto você quer gastar'], 'Porto la quarantadue, o la emme.', 'Eu uso 42, ou M.', 'la taglia para roupa; il numero para sapato.'),
  // Time
  q('quindici-giorni', 'time', '"Fra quindici giorni" quer dizer…', ['daqui a duas semanas', 'daqui a um mês e meio', 'daqui a 5 dias', 'daqui a 15 semanas'], 'Ci vediamo fra quindici giorni.', 'A gente se vê daqui a duas semanas.', 'Como no Brasil, duas semanas são "quinze dias". E una settimana também é otto giorni.'),
  q('quarto-ora', 'time', '"Arrivo fra un quarto d\'ora." A pessoa chega em…', ['15 minutos', '4 horas', '25 minutos', '40 minutos'], 'Un quarto d\'ora sono quindici minuti.', 'Um quarto de hora são 15 minutos.'),
  q('tre-quarti', 'time', '"Il viaggio dura tre quarti d\'ora." São…', ['45 minutos', '3 horas e 15', '34 minutos', '4 horas'], 'Tre quarti d\'ora sono quarantacinque minuti.', 'Três quartos de hora são 45 minutos.'),
  q('orario-24', 'time', 'A passagem marca "Partenza 21:30". O trem sai às…', ['nove e meia da noite', 'nove e meia da manhã', 'uma e meia da tarde', 'onze e meia da noite'], 'Il treno parte alle ventuno e trenta.', 'O trem sai às nove e meia da noite.'),
  q('cinquecento', 'time', 'O guia diz: "Un palazzo del Cinquecento". É do século…', ['XVI (de 1500 a 1599)', 'V (de 400 a 500)', 'XV (de 1400 a 1499)', 'L'], 'Il Cinquecento va dal millecinquecento al millecinquecentonovantanove.', 'O "Cinquecento" vai de 1500 a 1599.', 'Os italianos contam os séculos pelas centenas: il Quattrocento são os anos 1400.'),
  q('lustro', 'time', '"Un lustro" dura…', ['5 anos', '50 anos', '5 meses', '1 ano'], 'Un lustro sono cinque anni.', 'Um lustro são cinco anos.', 'un decennio = 10 anos; un secolo = 100 anos.'),
  // Temperature
  q('febbre', 'temperature', '"Ho trentanove di febbre." A pessoa…', ['está com febre alta', 'está bem', 'tem 39 anos', 'está com frio'], 'Trentanove di febbre è tanto.', '39 de febre é muito.'),
  q('sotto-zero', 'temperature', 'Nos Alpes: "Ci sono dieci gradi sotto zero." O que você veste?', ['roupa de neve: −10 °C', 'casaco leve: 10 °C', 'camiseta: 25 °C', 'roupa de banho: 30 °C'], 'Siamo a dieci gradi sotto zero, mettiti il cappotto.', 'Está fazendo 10 abaixo de zero, põe o casaco.'),
  q('forno', 'temperature', 'A receita diz: "Forno statico a 180 gradi per mezz\'ora". O bolo assa por…', ['30 minutos', '3 horas', '18 minutos', '1 hora e meia'], 'La torta cuoce a centottanta gradi per mezz\'ora.', 'O bolo assa a 180 graus por meia hora.', 'statico = sem ventilador; ventilato = com ventilador.'),
]
