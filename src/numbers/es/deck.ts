import type { DeckItem } from '../deck.ts'
import { mainWords as first, withoutResult } from '../ways.ts'
import { SPANISH_CONVERSIONS } from './conversions.ts'
import {
  casualPrice, dateToWords, equalsWords, formatNumber, formatPrice, itIs, MONTHS_PT, numberToSpanish, priceToWords, timeToWords,
} from './words.ts'

// The decks of the numbers trail in the Spanish course: the same eleven stages and ids as the
// English ones (../deck.ts), 30 cards each, about what trips a Brazilian in Spanish: mil millones,
// veintiún, quinientos, menos cuarto, el siglo veinte… Other ways of saying it come after ", o ".

const digitsOnly = (text: string) => text.replace(/\D/g, '')
const sameDigits = (expected: string) => (t: string) => t.trim() !== '' && digitsOnly(t) === digitsOnly(expected)
const n = numberToSpanish

const POINT_NOTE = 'Certo! O ponto decimal é o do México e da América Central (12.50). Na Espanha e em quase toda a América do Sul usa-se vírgula, como no Brasil (12,50).'

/** A decimal typed with a comma (3,05) or a point (3.05): both are used in Spanish. */
function decimalCheck(expected: string): Pick<DeckItem, 'check' | 'note' | 'input'> {
  const clean = (t: string) => t.trim().replace(/\s/g, '').replace('.', ',')
  return { input: 'decimal', check: (t) => clean(t) === expected, note: (t) => (t.includes('.') ? POINT_NOTE : undefined) }
}

const typedNumber = (id: string, shown: string, words: string, value: number, tip?: string, confusions?: string[]): DeckItem => ({
  id, shown, words, check: sameDigits(shown), input: 'numeric', modes: ['read', 'listen', 'write'], value, tip, confusions,
})
const heard = (id: string, shown: string, words: string, value: number, tip?: string): DeckItem => ({ id, shown, words, modes: ['read', 'hear'], value, tip })

// Stage 1: 0 to 100 and the hundreds.
const TIPS_1: Record<number, string> = {
  11: 'De 11 a 15: once, doce, trece, catorce, quince.', 14: 'catorce, com c: nada de "quatorze".', 15: 'quince = 15; cincuenta = 50. Não confunda!',
  50: 'quince = 15; cincuenta = 50. Não confunda!', 16: 'De 16 a 19 é uma palavra só: dieciséis, diecisiete, dieciocho, diecinueve.',
  21: 'De 21 a 29 é uma palavra só: veintiuno, veintidós… A partir de 31, com y: treinta y uno.', 31: 'A partir de 31, separado e com y: treinta y uno.',
  60: 'sesenta (60) e setenta (70): só uma letra muda. Ouça o s e o t.', 70: 'sesenta (60) e setenta (70): só uma letra muda. Ouça o s e o t.',
  66: 'sesenta (60) e setenta (70): só uma letra muda.', 77: 'sesenta (60) e setenta (70): só uma letra muda.',
  100: '100 redondo é cien; seguido de outro número, ciento: ciento uno.', 101: 'cien só para o 100 redondo; depois vira ciento: ciento uno, ciento veinte.',
  500: '500 é irregular: quinientos (nada de "cincocientos").', 700: '700 perde o i de siete: setecientos.', 900: '900 perde o ue de nueve: novecientos.', 1000: 'mil, sem "un": mil pesos.',
}
const CONFUSED_1: Record<number, number[]> = { 14: [40, 15], 15: [50, 5], 50: [15, 500], 60: [70, 16], 70: [60, 17], 66: [76, 67], 77: [67, 76], 500: [50, 15], 700: [70, 600], 900: [90, 800], 100: [101, 1000], 101: [100, 110] }
const numbers1 = (): DeckItem[] =>
  [0, 4, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 21, 25, 31, 40, 50, 60, 66, 70, 77, 90, 100, 101, 500, 700, 900, 1000]
    .map((v) => typedNumber(`n${v}`, formatNumber(v), n(v), v, TIPS_1[v], CONFUSED_1[v]?.map((c) => n(c))))

// Stage 2: thousands and millions, agreement with the noun and codes.
function numbers2(): DeckItem[] {
  const big = (v: number, other?: string, tip?: string) => typedNumber(`n${v}`, formatNumber(v), other ? `${n(v)}, o ${other}` : n(v), v, tip)
  const scale = 'Cuidado: mil millones = 1 bilhão no Brasil; un billón = 1 trilhão no Brasil.'
  const short = 'Antes de substantivo masculino, uno perde o o: un día, veintiún días, treinta y un días.'
  const women = 'As centenas concordam com o substantivo: doscientos pesos, doscientas personas.'
  const code = 'Números de quarto e de voo se dizem inteiros ou algarismo por algarismo. O zero é sempre cero.'
  return [
    big(1200, undefined, 'mil doscientos, sem "e" no meio: em espanhol o y só vai entre a dezena e a unidade (treinta y dos).'),
    big(1550), big(2000), big(3705), big(7016), big(10_000), big(15_500), big(48_000), big(100_000), big(276_000, undefined, 'Sem "e" depois da centena: doscientos setenta y seis mil.'),
    big(500_000, 'medio millón'), big(1_000_000, undefined, 'un millón, dos millones. Antes de substantivo leva de: un millón de personas.'),
    big(1_500_000, 'un millón y medio'), big(23_000_000), big(1_000_000_000, undefined, scale), big(7_800_000_000, undefined, scale), big(1_000_000_000_000, undefined, scale),
    typedNumber('days21', '21 días', 'veintiún días', 21, short, ['veintiuno días', 'veintiuna días']),
    typedNumber('years31', '31 años', 'treinta y un años', 31, short, ['treinta y uno años', 'treinta y una años']),
    typedNumber('nights41', '41 noches', 'cuarenta y una noches', 41, 'Com substantivo feminino, uno vira una: una noche, cuarenta y una noches.', ['cuarenta y un noches', 'cuarenta y uno noches']),
    typedNumber('people200', '200 personas', 'doscientas personas', 200, women, ['doscientos personas', 'dos cien personas']),
    typedNumber('women500', '500 libras', 'quinientas libras', 500.5, women, ['quinientos libras', 'cincocientas libras']),
    typedNumber('room204', 'Habitación 204', 'habitación doscientos cuatro, o habitación dos cero cuatro', 204, code),
    typedNumber('flight307', 'Vuelo 307', 'vuelo trescientos siete, o vuelo tres cero siete', 307, code),
    typedNumber('bus101', 'Autobús 101', 'autobús ciento uno, o autobús uno cero uno', 101, code),
    typedNumber('phone', '555 01 40', 'cinco cinco cinco, cero uno, cuarenta', 5550140, 'Telefones se dizem algarismo por algarismo ou em pares, como cada um preferir.'),
    typedNumber('agent', '007', 'cero cero siete', 7, 'Dois zeros seguidos: cero cero, sem a palavra "duplo".'),
    typedNumber('emergency', '112', 'uno uno dos, o ciento doce', 112, 'Emergência: 112 na Espanha; em vários países da América Latina, 911 (nueve uno uno).'),
    { id: 'half', shown: '0,5', words: 'cero coma cinco, o cero punto cinco', ...decimalCheck('0,5'), modes: ['read', 'listen', 'write'], value: 0.5, tip: 'coma onde se escreve vírgula (Espanha, América do Sul); punto onde se escreve ponto (México, América Central).' },
    { id: 'threeOhFive', shown: '3,05', words: 'tres coma cero cinco, o tres punto cero cinco', ...decimalCheck('3,05'), modes: ['read', 'listen', 'write'], value: 3.05, tip: 'Depois da coma, o zero se diz: tres coma cero cinco.' },
  ]
}

// Stage 3: times.
function times(spain: boolean): DeckItem[] {
  const tip = `Sempre com o artigo: es la una, son las dos. Dois jeitos: las siete cuarenta y cinco ou ${spain ? 'las ocho menos cuarto (Espanha)' : 'un cuarto para las ocho (América Latina); na Espanha, las ocho menos cuarto'}.`
  const typedTime = (h: number, m: number) => (t: string) => digitsOnly(t).replace(/^0+/, '') === `${h}${String(m).padStart(2, '0')}`
  const clock = (h: number, m: number, i: number): DeckItem => {
    const { digital, traditional } = timeToWords(h, m, spain)
    const words = digital === traditional ? digital : i % 2 ? `${traditional}, o ${digital}` : `${digital}, o ${traditional}`
    return { id: `t${h}-${m}`, shown: `${h}:${String(m).padStart(2, '0')}`, words, speech: itIs(first(words)), input: 'time', value: h * 60 + m, check: typedTime(h, m), modes: ['read', 'listen', 'write'], tip }
  }
  const regular = ([[7, 0], [9, 0], [1, 0], [3, 15], [6, 30], [10, 45], [8, 5], [4, 10], [11, 20], [2, 25], [1, 35], [5, 40], [9, 50], [7, 55], [12, 30],
    [6, 15], [1, 15], [3, 45], [10, 30], [8, 20], [4, 50], [11, 15], [1, 30]] as const).map(([h, m], i) => clock(h, m, i))
  const day = 'madrugada, mañana, tarde e noche vêm com de: las tres de la tarde. Na placa e na passagem é comum o relógio de 24 horas: las quince horas.'
  const period = (h: number, shown: string, words: string): DeckItem => ({
    id: `p${h}`, shown, words, speech: itIs(first(words)), input: 'time', value: h * 60 + 0.5, typed: `${h}:00`, modes: ['read', 'listen', 'write'], tip: day,
    check: (t) => [`${h}00`, `${h % 12}00`].includes(digitsOnly(t).replace(/^0+/, '')),
  })
  return [
    ...regular,
    period(5, '5:00 (madrugada)', 'las cinco de la madrugada'), period(8, '8:00 (manhã)', 'las ocho de la mañana'), period(15, '15:00', 'las tres de la tarde, o las quince horas'),
    period(20, '20:00', 'las ocho de la noche, o las veinte horas'), period(23, '23:00', 'las once de la noche, o las veintitrés horas'),
    { id: 'noon', shown: '12:00 (meio-dia)', words: 'mediodía, o las doce del día', speech: 'Es mediodía.', typed: '12:00', input: 'time', value: 720.1, check: (t) => digitsOnly(t) === '1200', modes: ['read', 'listen'], tip: 'mediodía = meio-dia, uma palavra só. Na Espanha, "al mediodía" vai até a hora do almoço, lá pelas duas.' },
    { id: 'midnight', shown: '00:00 (meia-noite)', words: 'medianoche, o las doce de la noche', speech: 'Es medianoche.', typed: '00:00', input: 'time', value: 0.1,
      check: (t) => digitsOnly(t) !== '' && ['0000', '1200', '2400'].includes(digitsOnly(t).padStart(4, '0')), modes: ['read', 'listen'], tip: 'medianoche = meia-noite, uma palavra só.' },
  ]
}

// Stage 4: dates (day and month), ordinals, floors and addresses.
function dates(spain: boolean): DeckItem[] {
  const tip = 'Com el e de: el tres de marzo. O dia 1 é el primero na América Latina e el uno na Espanha. "Em 3 de março" também é só el tres de marzo.'
  const date = (m: number, d: number): DeckItem => ({
    ...heard(`d${m}-${d}`, `${d} de ${MONTHS_PT[m]}`, d === 1 ? `${dateToWords(m, d, spain)}, o ${dateToWords(m, d, !spain)}` : dateToWords(m, d, spain), m * 31 + d, tip),
  })
  const days = ([[0, 1], [0, 6], [1, 2], [1, 14], [2, 3], [2, 21], [3, 15], [4, 5], [4, 1], [5, 24], [6, 9], [6, 28], [7, 16], [8, 18], [8, 11], [9, 12], [10, 2], [11, 25], [11, 31], [9, 7]] as const).map(([m, d]) => date(m, d))
  const floor = 'planta baja (ou piso bajo) = térreo; o primer piso é o andar acima. No Chile, no Peru e na Colômbia, o primer piso costuma ser o térreo.'
  const short = 'primero e tercero perdem o o antes de substantivo masculino: primer piso, tercer día. No feminino não muda: primera calle, tercera planta.'
  return [
    ...days,
    heard('ground', 'térreo', 'la planta baja', 1000, floor), heard('o1', '1º andar', 'el primer piso', 1001, short), heard('o2', '2º andar', 'el segundo piso', 1002, floor),
    heard('o3', '3º andar', 'el tercer piso', 1003, short), heard('o5', '5ª avenida', 'la quinta avenida', 1005, 'Ordinais até o décimo: primero, segundo, tercero, cuarto, quinto, sexto, séptimo, octavo, noveno, décimo.'),
    heard('o7', '7ª rua', 'la séptima calle', 1007, 'séptimo, com p: 7º.'), heard('o8', '8º lugar', 'el octavo lugar', 1008, 'octavo = oitavo.'),
    heard('o10', '10º aniversário', 'el décimo aniversario', 1010, 'Acima de dez, no dia a dia usa-se o número comum: el piso doce, el siglo veinte.'),
    heard('o12', '12º andar', 'el piso doce', 1012, 'Acima de dez, o número comum vem depois: el piso doce (nada de "duodécimo").'),
    heard('address', 'Calle Mayor, 21', 'calle Mayor, número veintiuno', 1021, 'O endereço vem com a rua antes e o número depois, como no Brasil.'),
  ]
}

// Stage 5: years, decades, centuries, a. C. and d. C.
function years(): DeckItem[] {
  const tip = 'O ano se diz como um número comum: 1985 = mil novecientos ochenta y cinco. O y só vai entre a dezena e a unidade.'
  const year = (y: number): DeckItem => ({ ...typedNumber(`y${y}`, String(y), n(y), y, tip), speech: `En ${n(y)}.` })
  const decade = 'Décadas com número comum: los años ochenta, los (años) noventa. O número não vai para o plural.'
  const century = 'Séculos com o número comum, não com ordinal: el siglo diecinueve, el siglo veintiuno. Até o X, ouve-se também o ordinal: el siglo quinto.'
  const era = 'a. C. = antes de Cristo; d. C. = después de Cristo.'
  return [
    ...[1492, 1500, 1521, 1700, 1776, 1810, 1822, 1905, 1950, 1969, 1977, 1985, 1999, 2000, 2008, 2015, 2026].map(year),
    heard('since', 'desde 1940', 'desde mil novecientos cuarenta', 1940.5, 'desde = desde, igual ao português.'),
    heard('fromTo', 'de 1936 a 1939', 'de mil novecientos treinta y seis a mil novecientos treinta y nueve', 1936.5, 'de … a …, ou desde … hasta …'),
    heard('90s', 'anos 90', 'los años noventa, o los noventa', 1990.5, decade), heard('80s', 'anos 80', 'los años ochenta, o los ochenta', 1980.5, decade),
    heard('20s', 'anos 20', 'los años veinte', 1920.5, decade), heard('c15', 'século XV', 'el siglo quince', 1400.5, century), heard('c19', 'século XIX', 'el siglo diecinueve', 1800.5, century),
    heard('c21', 'século XXI', 'el siglo veintiuno', 2000.6, century), heard('c5', 'século V', 'el siglo quinto, o el siglo cinco', 400.5, century),
    heard('bc500', '500 a. C.', 'quinientos antes de Cristo', -500, era), heard('ad79', '79 d. C.', 'setenta y nueve después de Cristo', 79, era),
    heard('oct12', '12/10/1492', 'el doce de octubre de mil cuatrocientos noventa y dos', 1492.5, 'Data completa: com de antes do mês e do ano, como em português.'),
    heard('born', 'nascido em 1958', 'nacido en mil novecientos cincuenta y ocho', 1958, 'nací en = nasci em.'),
  ]
}

/** "$1.299,99", "1299.99 €", "1,299.99" or "12" as cents. */
export function parseSpanishPrice(text: string): number | null {
  const t = text.replace(/[$€\s]/g, '')
  let normalized: string
  if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(t)) normalized = t.replace(/,/g, '')
  else if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t)) normalized = t.replace(/\./g, '').replace(',', '.')
  else normalized = t.replace(',', '.')
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null
  const [whole, frac = ''] = normalized.split('.')
  return Number(whole) * 100 + Number(frac.padEnd(2, '0'))
}

// Stage 6: prices, in the currency of the accent: pesos (Latin America) or euros (Spain).
function prices(spain: boolean): DeckItem[] {
  const tip = spain
    ? 'euro e céntimo (não "centavo"). No dia a dia: 12,50 € = doce con cincuenta, sem falar a moeda.'
    : 'Muitos países usam peso, cada um o seu, e o símbolo é $: no México, na Argentina e na Colômbia, $ não quer dizer dólar! No dia a dia: doce con cincuenta.'
  const one = 'Antes da moeda, uno perde o o: un peso, un euro, veintiún euros.'
  const price = (cents: number, casual = false, extra?: string, special?: string): DeckItem => {
    const full = priceToWords(cents, spain)
    const words = [casual ? casualPrice(cents) : full, casual ? full : undefined, extra].filter(Boolean).join(', o ')
    return {
      id: `c${cents}`, shown: formatPrice(cents, spain), words, speech: `Cuesta ${casual ? casualPrice(cents) : full}.`, value: cents, check: (t) => parseSpanishPrice(t) === cents,
      note: (t) => (/\.\d{1,2}\D*$/.test(t.trim()) ? POINT_NOTE : undefined), input: 'decimal', modes: ['read', 'listen', 'write'], tip: special ?? tip,
    }
  }
  return [
    price(50), price(20), price(99), price(100, false, undefined, one), price(150, true, spain ? 'uno cincuenta' : undefined), price(225, true), price(350, true), price(475, true), price(699, true), price(899, true),
    price(1000, false, undefined, spain ? 'pavos = euros, na gíria da Espanha: diez pavos.' : 'Cada país tem a sua gíria para dinheiro: lana (México), guita (Argentina), plata (quase toda a América do Sul).'),
    price(1250, true), price(1500), price(1599, true), price(1995, true), price(2100, false, undefined, one), price(2500), price(2990, true), price(4550, true), price(5000), price(6700), price(7750, true), price(9900),
    price(10_000), price(15_000), price(20_000), price(50_000, false, undefined, '500 é irregular: quinientos.'), price(150_000), price(1_200_000),
    price(100_000_000, false, undefined, 'millón leva de antes da moeda: un millón de pesos, dos millones de euros.'),
  ]
}

// Stage 7: measures of the metric system, with the ways of saying halves and quarters.
function measures(): DeckItem[] {
  const half = 'medio e media, sem "un" antes: medio kilo, media hora. Depois do número: un kilo y medio, dos horas y media.'
  const market = 'No mercado: un kilo de, medio kilo de, un cuarto de kilo de, cien gramos de, una docena de.'
  const height = 'Altura: mido uno setenta y cinco (o verbo é medir). Peso: peso setenta kilos.'
  const time = 'Tempo: media hora, un cuarto de hora, tres cuartos de hora.'
  const m = (id: string, shown: string, words: string, tip: string, value: number) => heard(id, shown, words, value, tip)
  return [
    m('km5', '5 km', 'cinco kilómetros', 'kilómetro, com a força no ló: ki-LÓ-metro.', 5), m('km1.5', '1,5 km', 'un kilómetro y medio, o uno coma cinco kilómetros', half, 1.5),
    m('km21', '21 km', 'veintiún kilómetros', 'Antes de substantivo masculino: veintiún kilómetros.', 21), m('m100', '100 m', 'cien metros', '100 redondo: cien.', 100), m('m1', '1 m', 'un metro', 'un metro, una hora.', 1),
    m('m0.5', '0,5 m', 'medio metro', half, 0.5), m('cm30', '30 cm', 'treinta centímetros', 'centímetro: cen-TÍ-metro.', 30), m('mm5', '5 mm', 'cinco milímetros', 'milímetro: mi-LÍ-metro.', 5.01),
    m('m2', '60 m²', 'sesenta metros cuadrados', 'm² = metros cuadrados.', 60), m('h1.75', '1,75 m (altura)', 'un metro setenta y cinco, o uno setenta y cinco', height, 1.75),
    m('kg1', '1 kg', 'un kilo', market, 1.01), m('kg0.5', '½ kg', 'medio kilo', half, 0.51), m('kg0.25', '250 g (¼ kg)', 'un cuarto de kilo, o doscientos cincuenta gramos', market, 0.25),
    m('kg0.75', '750 g (¾ kg)', 'tres cuartos de kilo, o setecientos cincuenta gramos', market, 0.75), m('kg1.5', '1,5 kg', 'un kilo y medio, o kilo y medio', half, 1.51), m('kg70', '70 kg (peso)', 'setenta kilos', height, 70),
    m('g200', '200 g', 'doscientos gramos', 'gramo, masculino como em português.', 200), m('dozen', '12 ovos', 'una docena de huevos', market, 12), m('halfDozen', '6 ovos', 'media docena de huevos', market, 6),
    m('l1', '1 L', 'un litro', 'un litro de leche.', 1.02), m('l0.5', '½ L', 'medio litro', half, 0.52), m('l2.5', '2,5 L', 'dos litros y medio, o dos coma cinco litros', half, 2.5), m('ml250', '250 ml', 'doscientos cincuenta mililitros', 'mililitro: mi-li-LI-tro.', 250),
    m('c25', '25 °C', 'veinticinco grados', 'Hace veinticinco grados = Está fazendo 25 graus.', 25), m('c-5', '−5 °C', 'cinco grados bajo cero, o menos cinco grados', 'bajo cero = abaixo de zero.', -5), m('c38', '38 °C (febre)', 'treinta y ocho de fiebre', 'Tengo treinta y ocho de fiebre = Estou com 38 de febre.', 38),
    m('kmh100', '100 km/h', 'cien kilómetros por hora', 'por hora, igual ao português.', 100.2), m('min30', '30 min', 'media hora, o treinta minutos', time, 30.1), m('min15', '15 min', 'un cuarto de hora, o quince minutos', time, 15), m('min90', '90 min', 'una hora y media, o noventa minutos', time, 90),
  ]
}

const MATH_TIP = 'más = mais · menos = menos · por = vezes · entre (ou dividido por) = dividido por · son ou es = é igual a'

/** "3 + 4 = 7": shown with digits, said in words, asked by sound or in words. */
function sum(a: string, words: string, result: string, tip = MATH_TIP): DeckItem {
  return {
    id: `m${a}`, shown: `${a} = ${result}`, words, speech: `¿Cuánto es ${withoutResult(first(words))}?`, question: `${a} = ?`, reveal: `${a} = ${result}`,
    typed: result, check: sameDigits(result), input: 'numeric', modes: ['read', 'listen', 'write'], value: Number(digitsOnly(result)), tip,
  }
}

// Stage 8: easy spoken math, with the hundreds, and fractions.
function math1(): DeckItem[] {
  const op = (a: number, sym: string, word: string, b: number, r: number) => sum(`${formatNumber(a)} ${sym} ${b}`, equalsWords(`${n(a)} ${word} ${n(b)}`, r), formatNumber(r))
  const fraction = 'Frações: ½ = un medio (a metade: la mitad) · ⅓ = un tercio · ¼ = un cuarto · ¾ = tres cuartos · ⅔ = dos tercios.'
  const frac = (id: string, shown: string, words: string, value: number) => heard(id, shown, words, value, fraction)
  return [
    op(2, '+', 'más', 3, 5), op(7, '+', 'más', 8, 15), op(10, '+', 'más', 20, 30), op(15, '+', 'más', 6, 21), op(100, '+', 'más', 200, 300), op(250, '+', 'más', 250, 500),
    op(9, '−', 'menos', 4, 5), op(20, '−', 'menos', 6, 14), op(50, '−', 'menos', 15, 35), op(100, '−', 'menos', 1, 99), op(1000, '−', 'menos', 100, 900),
    op(3, '×', 'por', 4, 12), op(5, '×', 'por', 5, 25), op(2, '×', 'por', 8, 16), op(10, '×', 'por', 10, 100), op(7, '×', 'por', 100, 700), op(6, '×', 'por', 11, 66),
    op(12, '÷', 'entre', 3, 4), op(20, '÷', 'entre', 4, 5), op(100, '÷', 'entre', 10, 10), op(600, '÷', 'entre', 2, 300), op(9, '÷', 'entre', 3, 3), op(4, '÷', 'entre', 4, 1),
    frac('half', '½', 'un medio, o la mitad', 0.5), frac('third', '⅓', 'un tercio, o la tercera parte', 0.33), frac('quarter', '¼', 'un cuarto, o la cuarta parte', 0.25),
    frac('threeQuarters', '¾', 'tres cuartos', 0.75), frac('twoThirds', '⅔', 'dos tercios', 0.66),
    sum('½ × 10', 'la mitad de diez es cinco', '5', fraction), sum('¼ × 100', 'la cuarta parte de cien es veinticinco', '25', fraction),
  ]
}

// Stage 9: percentages, powers, roots, averages, decimals and signs.
function math2(): DeckItem[] {
  const powers = 'x² = al cuadrado · x³ = al cubo · 2⁴ = dos a la cuarta (potencia)'
  const roots = '√ = la raíz cuadrada de · ∛ = la raíz cúbica de'
  const pct = 'A porcentagem leva artigo: el diez por ciento de los turistas (ou un diez por ciento).'
  const signs = '> mayor que (maior que) · < menor que (menor que) · ≠ distinto de (diferente de) · = igual a'
  const minus = 'Números negativos: menos tres.'
  const decimal = (id: string, shown: string, words: string, value: number, tip: string): DeckItem => ({ id, shown, words, ...decimalCheck(shown), modes: ['read', 'listen', 'write'], value, tip })
  return [
    sum('10% de 50', 'el diez por ciento de cincuenta es cinco', '5', pct), sum('50% de 80', 'el cincuenta por ciento de ochenta es cuarenta', '40', pct),
    sum('25% de 200', 'el veinticinco por ciento de doscientos es cincuenta', '50', pct), heard('pct100', '100%', 'el cien por ciento, o el ciento por ciento', 100, pct),
    { ...heard('pct15', '15%', 'el quince por ciento', 15, pct), check: sameDigits('15'), typed: '15', input: 'numeric', modes: ['read', 'hear', 'listen'] },
    sum('3²', 'tres al cuadrado es nueve', '9', powers), sum('5²', 'cinco al cuadrado es veinticinco', '25', powers), sum('10²', 'diez al cuadrado es cien', '100', powers),
    sum('2³', 'dos al cubo es ocho', '8', powers), sum('3³', 'tres al cubo es veintisiete', '27', powers), sum('10³', 'diez al cubo es mil', '1.000', powers),
    sum('2⁴', 'dos a la cuarta es dieciséis', '16', powers), sum('2⁵', 'dos a la quinta es treinta y dos', '32', powers),
    sum('√9', 'la raíz cuadrada de nueve es tres', '3', roots), sum('√16', 'la raíz cuadrada de dieciséis es cuatro', '4', roots), sum('√100', 'la raíz cuadrada de cien es diez', '10', roots),
    sum('∛8', 'la raíz cúbica de ocho es dos', '2', roots), sum('∛27', 'la raíz cúbica de veintisiete es tres', '3', roots),
    sum('média de 2, 4 e 6', 'el promedio de dos, cuatro y seis es cuatro', '4', 'el promedio = a média. Na Espanha diz-se também la media.'),
    sum('média de 10 e 20', 'el promedio de diez y veinte es quince', '15', 'el promedio = a média. Na Espanha diz-se também la media.'),
    decimal('d1.5', '1,5', 'uno coma cinco, o uno punto cinco', 1.5, 'coma (Espanha, América do Sul) ou punto (México, América Central).'),
    decimal('d0.25', '0,25', 'cero coma veinticinco, o cero punto veinticinco', 0.25, 'Depois da coma, dois algarismos se leem juntos: cero coma veinticinco.'),
    decimal('d3.14', '3,14', 'tres coma catorce, o tres punto catorce', 3.14, 'π (pi) ≈ tres coma catorce.'),
    heard('neg3', '−3', 'menos tres', -3, minus), heard('neg5-8', '5 − 8 = −3', 'cinco menos ocho es menos tres', -3.1, minus), heard('x7', 'x = 7', 'equis es igual a siete', 7, 'A letra x se chama equis.'),
    heard('ratio', '1:2', 'uno a dos', 0.5, 'Proporção: 1:2 = uno a dos.'), heard('gt', '3 > 2', 'tres es mayor que dos', 3.2, signs), heard('lt', '2 < 5', 'dos es menor que cinco', 2.5, signs), heard('ne', '7 ≠ 8', 'siete es distinto de ocho', 7.8, signs),
  ]
}

// Stage 10: geometry words and areas.
function geometry(): DeckItem[] {
  const shapes = 'Formas: cuadrado, rectángulo, triángulo, círculo, óvalo.'
  const solids = 'Sólidos: cubo, esfera, cilindro, pirámide, cono.'
  const sizes = 'Medidas: el largo (comprimento), el ancho (largura), el alto ou la altura (altura), la profundidad.'
  const parts = 'Partes: lado, arista (aresta), vértice, ángulo.'
  const list: [string, string, string, string][] = [
    ['m2', '20 m²', 'veinte metros cuadrados', 'm² = metros cuadrados.'], ['m3', '3 m³', 'tres metros cúbicos', 'm³ = metros cúbicos.'], ['by', '5 m × 4 m (sala)', 'cinco metros por cuatro', 'Dimensões: 5 × 4 = cinco por cuatro.'],
    ['area', 'área', 'el área', 'el área leva el, mas é feminina: el área pequeña… la superficie é outro jeito.'], ['perimeter', 'perímetro', 'el perímetro', 'el perímetro = o perímetro.'], ['volume', 'volume', 'el volumen', 'volumen, com n; no plural, volúmenes.'],
    ['square', 'quadrado', 'el cuadrado', shapes], ['rectangle', 'retângulo', 'el rectángulo', shapes], ['triangle', 'triângulo', 'el triángulo', shapes], ['circle', 'círculo', 'el círculo', shapes], ['oval', 'oval', 'el óvalo', shapes],
    ['radius', 'raio', 'el radio', 'el radio = o raio. O rádio de ouvir música é la radio (em alguns países, el radio).'], ['diameter', 'diâmetro', 'el diámetro', 'el radio = o raio · el diámetro = o diâmetro.'], ['angle', 'ângulo', 'el ángulo', parts],
    ['right', 'ângulo reto (90°)', 'el ángulo recto, o noventa grados', 'ángulo recto = ângulo reto.'], ['deg45', '45°', 'cuarenta y cinco grados', 'Ângulos se dizem em grados.'],
    ['straight', 'linha reta', 'la línea recta', 'recta = reta · curva = curva.'], ['parallel', 'linhas paralelas', 'las líneas paralelas', 'línea, com acento: LÍ-ne-a.'],
    ['length', 'comprimento', 'el largo', `${sizes} Cuidado: largo em espanhol é "comprido"!`], ['width', 'largura', 'el ancho', `${sizes} Cuidado: "largo" em português é ancho em espanhol.`], ['height', 'altura', 'el alto, o la altura', sizes], ['depth', 'profundidade', 'la profundidad', sizes],
    ['cube', 'cubo', 'el cubo', `${solids} Na Espanha, el cubo é também o balde.`], ['sphere', 'esfera', 'la esfera', solids], ['cylinder', 'cilindro', 'el cilindro', solids], ['pyramid', 'pirâmide', 'la pirámide', solids], ['cone', 'cone', 'el cono', solids],
    ['side', 'lado', 'el lado', parts], ['vertex', 'vértice', 'el vértice', parts], ['edge', 'aresta', 'la arista', parts],
  ]
  return list.map(([id, shown, words, tip], i) => heard(id, shown, words, i + 1, tip))
}

/** The 30 cards of each stage, by stage id. */
export const SPANISH_DECKS: Record<string, (spain: boolean) => DeckItem[]> = {
  numbers1: () => numbers1(), numbers2: () => numbers2(), times, dates, years: () => years(), prices, measures: () => measures(), conversions: () => SPANISH_CONVERSIONS,
  math1: () => math1(), math2: () => math2(), geometry: () => geometry(),
}
