import type { DeckItem } from '../deck.ts'
import { mainWords as first, withoutResult } from '../ways.ts'
import { ITALIAN_CONVERSIONS } from './conversions.ts'
import {
  casualPrice, dateToWords, equalsWords, formatNumber, formatPrice, itIs, MONTHS_PT, numberToItalian, priceToWords, timeToWords,
} from './words.ts'

// The decks of the numbers trail in the Italian course: the same eleven stages and ids as the
// English ones (../deck.ts), 30 cards each, about what trips a Brazilian in Italian: sessanta ×
// settanta, ventotto, duemila, un miliardo, meno un quarto, l'otto marzo, il Cinquecento, un etto…
// Other ways of saying it come after ", o ".

const digitsOnly = (text: string) => text.replace(/\D/g, '')
const sameDigits = (expected: string) => (t: string) => t.trim() !== '' && digitsOnly(t) === digitsOnly(expected)
const n = numberToItalian

const POINT_NOTE = 'Certo! Só um detalhe: em italiano o decimal usa vírgula, como no Brasil (12,50).'

/** A decimal typed with a comma (3,05) or, accepted with a note, with a point (3.05). */
function decimalCheck(expected: string): Pick<DeckItem, 'check' | 'note' | 'input'> {
  const clean = (t: string) => t.trim().replace(/\s/g, '').replace('.', ',')
  return { input: 'decimal', check: (t) => clean(t) === expected, note: (t) => (t.includes('.') ? POINT_NOTE : undefined) }
}

const typedNumber = (id: string, shown: string, words: string, value: number, tip?: string, confusions?: string[]): DeckItem => ({
  id, shown, words, check: sameDigits(shown), input: 'numeric', modes: ['read', 'listen', 'write'], value, tip, confusions,
})
const heard = (id: string, shown: string, words: string, value: number, tip?: string): DeckItem => ({ id, shown, words, modes: ['read', 'hear'], value, tip })

// Stage 1: 0 to 100 and the hundreds.
const LOST_VOWEL = 'Antes de uno e otto, a dezena perde a vogal: venti + uno = ventuno, venti + otto = ventotto.'
const SIXTIES = 'sessanta (60, com ss de sei) × settanta (70, com tt de sette).'
const TEENS = 'De 11 a 16, -dici vem no fim (sedici); de 17 a 19, no começo: diciassette, diciotto, diciannove.'
const TIPS_1: Record<number, string> = {
  0: 'zero começa com som de "dz".', 6: 'sei (6) é igual a sei, "você é": o contexto resolve.', 7: 'sette, com a letra dobrada: segure o tt.', 11: `undici. ${TEENS}`, 12: 'dodici (12) × due (2) × duecento (200).',
  13: 'tredici (13) × trenta (30).', 14: 'quattordici (14) × quaranta (40).', 15: 'quindici (15) × cinquanta (50): qui × cin.', 16: `sedici (16) × sei (6). ${TEENS}`, 17: `diciassette, com ss. ${TEENS}`, 19: `diciannove, com nn. ${TEENS}`,
  20: 'venti (20): só ele termina em -i; as outras dezenas terminam em -anta ou -enta.', 21: LOST_VOWEL, 23: 'Com três no fim, entra o acento: ventitré, trentatré. O tre sozinho não tem.', 28: LOST_VOWEL, 30: 'trenta (30) × tredici (13).', 40: 'quaranta (40) × quattordici (14).',
  50: 'cinquanta (50) × quindici (15).', 60: SIXTIES, 67: SIXTIES, 70: SIXTIES, 76: SIXTIES, 88: `ottantotto. ${LOST_VOWEL}`, 90: 'novanta (90) × nove (9).', 100: 'cento, sem "um" antes e sem plural: cento, duecento.',
  101: 'centouno, tudo junto e sem "e".', 180: 'cento perde o o antes de ottanta: centottanta.', 200: 'As centenas são uma palavra só e não mudam: duecento uomini, duecento donne.', 700: 'settecento (700) × seicento (600).', 1000: 'mille = mil. No plural vira mila: duemila, tremila.',
}
const CONFUSED_1: Record<number, number[]> = {
  6: [7, 16], 7: [6, 17], 12: [2, 200], 13: [30, 3], 14: [40, 4], 15: [50, 5], 16: [6, 60], 17: [70, 7], 19: [90, 9], 21: [20, 31], 28: [27, 80], 30: [13, 40], 40: [14, 50], 50: [15, 500], 60: [70, 16], 67: [76, 77], 70: [60, 17],
  76: [67, 66], 88: [80, 78], 90: [19, 80], 100: [101, 1000], 101: [100, 110], 180: [108, 170], 200: [102, 12], 700: [600, 70], 1000: [100, 2000],
}
const numbers1 = (): DeckItem[] =>
  [0, 6, 7, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21, 23, 28, 30, 40, 50, 60, 67, 70, 76, 88, 90, 100, 101, 180, 200, 700, 1000]
    .map((v) => typedNumber(`n${v}`, formatNumber(v), n(v), v, TIPS_1[v], CONFUSED_1[v]?.map((c) => n(c))))

// Stage 2: thousands and millions, numbers before a noun and codes.
function numbers2(): DeckItem[] {
  const big = (v: number, other?: string, tip = 'Abaixo de um milhão, o número se escreve numa palavra só, sem "e".') => typedNumber(`n${v}`, formatNumber(v), other ? `${n(v)}, o ${other}` : n(v), v, tip)
  const thousand = 'mille só para mil; do dois em diante, mila: duemila, diecimila, centomila.'
  const scale = 'Cuidado: un miliardo = 1 bilhão no Brasil; un bilione = 1 trilhão no Brasil.'
  const short = 'Antes de um substantivo, ventuno e trentuno costumam encurtar: ventun giorni, trentun anni.'
  const code = 'Números de quarto, de voo e de ônibus se dizem inteiros, como um número comum. Zero no meio não se lê.'
  return [
    big(1200), big(1550), big(2000, undefined, thousand), big(3705), big(7016), big(10_000, undefined, thousand), big(15_500), big(80_000, undefined, thousand), big(100_000, undefined, thousand),
    big(276_000), big(500_000, 'mezzo milione'), big(1_000_000, undefined, 'un milione, due milioni. Antes de substantivo leva di: un milione di persone.'), big(1_500_000, 'un milione e mezzo'), big(23_000_000),
    big(1_000_000_000, undefined, scale), big(7_800_000_000, undefined, scale), big(1_000_000_000_000, 'mille miliardi', scale),
    typedNumber('days21', '21 dias', 'ventun giorni, o ventuno giorni', 21, short, ['ventuna giorni', 'venti e un giorni']),
    typedNumber('years31', '31 anos', 'trentun anni, o trentuno anni', 31, `Idade com avere: ho trentun anni. ${short}`, ['trenta e un anni', 'tredici anni']),
    typedNumber('nights41', '41 noites', 'quarantun notti, o quarantuno notti', 41, short, ['quattordici notti', 'quaranta e una notti']),
    typedNumber('people200', '200 pessoas', 'duecento persone', 200, 'cento nunca muda: duecento persone, trecento euro.', ['duecenti persone', 'centodue persone']),
    typedNumber('pages1000', '1.000 páginas', 'mille pagine', 1000, thousand, ['mila pagine', 'cento pagine']),
    typedNumber('room204', 'Quarto 204', 'camera duecentoquattro', 204, `camera = quarto de hotel (câmera de foto é la macchina fotografica). ${code}`),
    typedNumber('flight307', 'Voo 307', 'volo trecentosette', 307, code), typedNumber('bus91', 'Ônibus 91', 'autobus novantuno', 91, code),
    typedNumber('phone', '347 60 70 118', 'tre quattro sette, sessanta, settanta, centodiciotto', 3476070118, 'O telefone se diz em blocos, como a pessoa preferir. Celular começa com 3 e não tem zero antes.'),
    typedNumber('agent', '007', 'zero zero sette', 7.5, 'James Bond em italiano é zero zero sette.'),
    typedNumber('emergency', '112', 'uno uno due, o centododici', 112, 'Emergência: 112 em toda a Europa. É o número a guardar.'),
    { id: 'half', shown: '0,5', words: 'zero virgola cinque', ...decimalCheck('0,5'), modes: ['read', 'listen', 'write'], value: 0.5, tip: 'O decimal usa vírgula, como no Brasil, e ela se lê virgola.' },
    { id: 'threeOhFive', shown: '3,05', words: 'tre virgola zero cinque', ...decimalCheck('3,05'), modes: ['read', 'listen', 'write'], value: 3.05, tip: 'Depois da virgola, o zero se diz: tre virgola zero cinque.' },
  ]
}

// Stage 3: times.
function times(): DeckItem[] {
  const tip = "Sono le…, mas è l'una, è mezzogiorno. Depois da meia hora, a conversa conta o que falta: le otto meno un quarto = 7:45."
  const typedTime = (h: number, m: number) => (t: string) => digitsOnly(t).replace(/^0+/, '') === `${h}${String(m).padStart(2, '0')}`
  const clock = (h: number, m: number, i: number): DeckItem => {
    const { digital, traditional } = timeToWords(h, m)
    const words = digital === traditional ? digital : i % 2 ? `${traditional}, o ${digital}` : `${digital}, o ${traditional}`
    return { id: `t${h}-${m}`, shown: `${h}:${String(m).padStart(2, '0')}`, words, speech: itIs(first(words)), input: 'time', value: h * 60 + m, check: typedTime(h, m), modes: ['read', 'listen', 'write'], tip }
  }
  const regular = ([[7, 0], [9, 0], [1, 0], [3, 15], [6, 30], [10, 45], [8, 5], [4, 10], [11, 20], [2, 25], [1, 35], [5, 40], [9, 50], [7, 55],
    [6, 15], [1, 15], [3, 45], [10, 30], [8, 20], [4, 50], [11, 15], [1, 30]] as const).map(([h, m], i) => clock(h, m, i))
  const day = 'di mattina = da manhã · del pomeriggio = da tarde · di sera = da noite · di notte = da madrugada. O relógio de 24 horas é comum em horários e até na conversa.'
  const period = (h: number, shown: string, words: string, minutes = 0): DeckItem => {
    const mm = String(minutes).padStart(2, '0')
    return {
      id: `p${h}`, shown, words, speech: itIs(first(words)), input: 'time', value: h * 60 + 0.5, typed: `${h}:${mm}`, modes: ['read', 'listen', 'write'], tip: day,
      check: (t) => [`${h}${mm}`, `${h % 12}${mm}`].includes(digitsOnly(t).replace(/^0+/, '')),
    }
  }
  return [
    ...regular,
    period(5, '5:00 (manhã)', 'le cinque di mattina, o le cinque del mattino'), period(8, '8:00 (manhã)', 'le otto di mattina, o le otto del mattino'), period(15, '15:00', 'le tre del pomeriggio, o le quindici'),
    period(20, '20:30', 'le venti e trenta, o le otto e mezza di sera', 30), period(23, '23:00', 'le undici di sera, o le ventitré'),
    { id: 'noon', shown: '12:00 (meio-dia)', words: 'mezzogiorno', speech: 'È mezzogiorno.', typed: '12:00', input: 'time', value: 720.1, check: (t) => digitsOnly(t) === '1200', modes: ['read', 'listen'], tip: 'mezzogiorno = meio-dia, sem artigo: a mezzogiorno. O Mezzogiorno, com maiúscula, é o sul da Itália.' },
    { id: 'midnight', shown: '00:00 (meia-noite)', words: 'mezzanotte', speech: 'È mezzanotte.', typed: '00:00', input: 'time', value: 0.1,
      check: (t) => digitsOnly(t) !== '' && ['0000', '1200', '2400'].includes(digitsOnly(t).padStart(4, '0')), modes: ['read', 'listen'], tip: 'mezzanotte = meia-noite, sem artigo: a mezzanotte.' },
    { id: 'noonHalf', shown: '12:30', words: 'mezzogiorno e mezzo, o le dodici e trenta', speech: 'È mezzogiorno e mezzo.', typed: '12:30', input: 'time', value: 750, check: typedTime(12, 30), modes: ['read', 'listen', 'write'], tip: 'mezzogiorno é masculino: mezzogiorno e mezzo. Com as horas, o mais comum é mezza: le sette e mezza.' },
  ]
}

// Stage 4: dates (day and month), ordinals, floors and addresses.
function dates(): DeckItem[] {
  const tip = "Com il e sem \"de\": il tre marzo. Só o dia 1 é ordinal: il primo maggio. Antes de vogal, l': l'otto, l'undici. \"Em 3 de março\" também é só il tre marzo."
  const date = (m: number, d: number): DeckItem => heard(`d${m}-${d}`, `${d} de ${MONTHS_PT[m]}`, dateToWords(m, d), m * 31 + d, tip)
  const days = ([[0, 1], [0, 6], [1, 2], [1, 14], [2, 8], [2, 21], [3, 25], [4, 1], [4, 11], [5, 2], [6, 16], [6, 28], [7, 15], [8, 18], [8, 8], [9, 12], [10, 11], [11, 25], [11, 31], [9, 7]] as const).map(([m, d]) => date(m, d))
  const floor = 'il piano terra = o térreo (nos botões, T ou 0); il primo piano é o andar acima dele, como no Brasil.'
  const ordinals = 'Os dez primeiros são próprios: primo, secondo, terzo, quarto, quinto, sesto, settimo, ottavo, nono, decimo. Do 11 em diante, -esimo: undicesimo.'
  const agree = 'O ordinal concorda como adjetivo: il primo giorno, la prima strada.'
  return [
    ...days,
    heard('ground', 'térreo', 'il piano terra, o il pianterreno', 1000, floor), heard('o1', '1º andar', 'il primo piano', 1001, floor), heard('o2', '2º andar', 'il secondo piano', 1002, ordinals),
    heard('o3', '3º andar', 'il terzo piano', 1003, ordinals), heard('o6', '6º dia', 'il sesto giorno', 1006, `${ordinals} sesto (6º) × settimo (7º).`),
    heard('o7', '1ª rua', 'la prima strada', 1007, agree), heard('o9', '9ª sinfonia', 'la nona sinfonia', 1008, `${agree} La nona de Beethoven; e la nonna, com nn, é a avó.`),
    heard('o10', '10º aniversário', 'il decimo anniversario', 1010, 'anniversario é o de casamento ou de um fato. O da pessoa é il compleanno.'), heard('o21', '21º andar', 'il ventunesimo piano', 1012, 'O número perde a vogal final e ganha -esimo: ventuno, ventunesimo.'),
    heard('address', 'Rua Garibaldi, 21', 'via Garibaldi, ventuno', 1021, 'Como no Brasil, o número vem depois da rua. via = rua; corso e viale = avenida; piazza = praça.'),
  ]
}

// Stage 5: years, decades, centuries, a.C. and d.C.
function years(): DeckItem[] {
  const tip = 'O ano se diz como um número comum, numa palavra só. "Em 1985" = nel 1985, com artigo.'
  const year = (y: number): DeckItem => ({ ...typedNumber(`y${y}`, String(y), n(y), y, tip), speech: `Nel ${n(y)}.` })
  const decade = 'Décadas: gli anni + número: gli anni Ottanta. "Nos anos 80" = negli anni Ottanta.'
  const century = 'Do século XIII ao XX, o italiano diz a centena, com maiúscula: il Quattrocento = os anos 1400 = século XV.'
  const era = 'a.C. = avanti Cristo; d.C. = dopo Cristo.'
  return [
    ...[1321, 1492, 1500, 1564, 1633, 1720, 1804, 1861, 1905, 1946, 1960, 1982, 1998, 2000, 2006, 2015, 2026].map(year),
    heard('since', 'desde 1940', 'dal millenovecentoquaranta', 1940.5, 'dal = desde, para o que continua: abito qui dal 2010.'),
    heard('fromTo', 'de 1915 a 1918', 'dal millenovecentoquindici al millenovecentodiciotto', 1914.5, 'dal … al … = de … a …'),
    heard('90s', 'anos 90', 'gli anni Novanta', 1990.5, decade), heard('80s', 'anos 80', 'gli anni Ottanta', 1980.5, decade), heard('20s', 'anos 20', 'gli anni Venti', 1920.5, decade),
    heard('c15', 'século XV', 'il Quattrocento, o il quindicesimo secolo', 1400.5, century), heard('c16', 'século XVI', 'il Cinquecento, o il sedicesimo secolo', 1500.5, century),
    heard('c21', 'século XXI', 'il ventunesimo secolo', 2000.6, 'O século atual só se diz com ordinal: il ventunesimo secolo.'), heard('c1', 'século I', 'il primo secolo', 0.5, 'Antes do século XIII, só com ordinal: il primo secolo dopo Cristo.'),
    heard('bc753', '753 a.C.', 'settecentocinquantatré avanti Cristo', -753, `${era} É a data da lenda da fundação de Roma.`), heard('ad79', '79 d.C.', 'settantanove dopo Cristo', 79, `${era} Foi quando o Vesúvio cobriu Pompeia.`),
    heard('jun2', '02/06/1946', 'il due giugno millenovecentoquarantasei', 1946.5, 'Data completa sem nenhum "de". Em 2 de junho de 1946 a Itália virou república.'),
    heard('born', 'nascido em 1958', 'nato nel millenovecentocinquantotto', 1958, 'sono nato nel = nasci em. Mulher: sono nata nel.'),
  ]
}

// Stage 6: prices in euros.
function prices(): DeckItem[] {
  const tip = 'euro nunca muda: un euro, due euro. centesimo muda: un centesimo, venti centesimi. No dia a dia, centesimi some: dodici euro e cinquanta, ou só dodici e cinquanta.'
  const price = (cents: number, casual = false, special?: string): DeckItem => {
    const full = priceToWords(cents)
    const everyday = casualPrice(cents)
    return {
      id: `c${cents}`, shown: formatPrice(cents), words: casual ? `${everyday}, o ${full}` : full, speech: `Costa ${casual ? everyday : full}.`, value: cents, check: (t) => parseItalianPrice(t) === cents,
      note: (t) => (/\.\d{1,2}\D*$/.test(t.trim()) ? POINT_NOTE : undefined), input: 'decimal', modes: ['read', 'listen', 'write'], tip: special ?? tip,
    }
  }
  return [
    price(50), price(20), price(99), price(100), price(150, true), price(225, true), price(350, true), price(475, true), price(699, true), price(899, true),
    price(1000, false, 'Notas: una banconota da dieci euro. Moedas: una moneta da due euro.'), price(1250, true), price(1500), price(1599, true), price(1995, true), price(2100, false, 'Antes de euro, ventuno encurta: ventun euro.'), price(2500), price(2990, true), price(4550, true), price(5000),
    price(6000, false, SIXTIES), price(7000, false, SIXTIES), price(7750, true, SIXTIES), price(9900), price(10_000), price(15_000), price(20_000), price(150_000), price(1_200_000),
    price(100_000_000, false, 'milione leva di antes da moeda: un milione di euro.'),
  ]
}

/** "1.299,99 €", "1299.99" or "12" as cents. */
export function parseItalianPrice(text: string): number | null {
  const t = text.replace(/[€\s]/g, '')
  const normalized = /^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t.replace(',', '.')
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null
  const [whole, frac = ''] = normalized.split('.')
  return Number(whole) * 100 + Number(frac.padEnd(2, '0'))
}

// Stage 7: measures of the metric system, with the ways of saying halves and quarters.
function measures(): DeckItem[] {
  const half = "mezzo antes do substantivo concorda: mezzo chilo, mezza bottiglia, mezz'ora. Depois, e mezzo: un chilo e mezzo; com ora, un'ora e mezza."
  const market = "Na feira: un chilo di, mezzo chilo di, un etto di (100 g), una dozzina di. Depois da quantidade, sempre di."
  const person = 'Altura: sono alto un metro e settantacinque. Peso: peso settanta chili.'
  const time = "Tempo: mezz'ora, un quarto d'ora, tre quarti d'ora."
  const m = (id: string, shown: string, words: string, tip: string, value: number) => heard(id, shown, words, value, tip)
  return [
    m('km5', '5 km', 'cinque chilometri', 'chilometro: o ch soa como k.', 5), m('km1.5', '1,5 km', 'un chilometro e mezzo, o uno virgola cinque chilometri', half, 1.5),
    m('km21', '21 km', 'ventun chilometri', 'Antes de substantivo, ventuno encurta: ventun chilometri.', 21), m('m100', '100 m', 'cento metri', 'cento, sem "um" antes.', 100), m('m1', '1 m', 'un metro', "un metro, un'ora.", 1),
    m('m0.5', '0,5 m', 'mezzo metro, o cinquanta centimetri', half, 0.5), m('cm30', '30 cm', 'trenta centimetri', 'A força vai no ti: cenTImetri.', 30), m('mm5', '5 mm', 'cinque millimetri', 'millimetro, com dois l.', 5.01),
    m('m2', '60 m²', 'sessanta metri quadrati', 'm² = metri quadrati. É assim que se mede um apartamento.', 60), m('h1.75', '1,75 m (altura)', 'un metro e settantacinque', person, 1.75),
    m('kg1', '1 kg', 'un chilo', market, 1.01), m('kg0.5', '500 g (½ kg)', 'mezzo chilo, o cinquecento grammi', market, 0.51), m('kg0.25', '250 g', 'due etti e mezzo, o duecentocinquanta grammi', market, 0.25),
    m('kg2', '2 kg', 'due chili', market, 2), m('kg1.5', '1,5 kg', 'un chilo e mezzo', half, 1.51), m('kg70', '70 kg (peso)', 'settanta chili', person, 70),
    m('hg1', '100 g', 'un etto, o cento grammi', 'un etto = 100 gramas, a medida do presunto e do queijo.', 0.1), m('dozen', '12 ovos', 'una dozzina di uova, o dodici uova', "L'uovo é masculino, le uova é feminino: um dos plurais estranhos do italiano.", 12), m('halfDozen', '6 ovos', 'mezza dozzina di uova, o sei uova', half, 6),
    m('l1', '1 L', 'un litro', 'un litro di latte.', 1.02), m('l0.5', '½ L', 'mezzo litro', half, 0.52), m('l2.5', '2,5 L', 'due litri e mezzo, o due virgola cinque litri', half, 2.5), m('ml250', '250 ml (vinho)', "un quarto di litro, o duecentocinquanta millilitri", 'No restaurante, un quarto (ou un quartino) de vinho da casa.', 250),
    m('c25', '25 °C', 'venticinque gradi', 'Ci sono venticinque gradi = Está fazendo 25 graus.', 25), m('c-5', '−5 °C', 'cinque gradi sotto zero, o meno cinque', 'Siamo a meno cinque = Está fazendo 5 abaixo de zero.', -5), m('c38', '38 °C (febre)', 'trentotto di febbre', 'Ho trentotto di febbre = Estou com 38 de febre.', 38),
    m('kmh100', '100 km/h', "cento chilometri all'ora, o cento chilometri orari", "all'ora ou orari = por hora.", 100.2), m('min30', '30 min', "mezz'ora, o trenta minuti", time, 30.1), m('min15', '15 min', "un quarto d'ora, o quindici minuti", time, 15), m('min90', '90 min', "un'ora e mezza, o novanta minuti", time, 90),
  ]
}

const MATH_TIP = 'più = mais · meno = menos · per = vezes · diviso = dividido por · fa = é igual a.'

/** "3 + 4 = 7": shown with digits, said in words, asked by sound or in words. */
function sum(a: string, words: string, result: string, tip = MATH_TIP): DeckItem {
  return {
    id: `m${a}`, shown: `${a} = ${result}`, words, speech: `Quanto fa ${withoutResult(first(words))}?`, question: `${a} = ?`, reveal: `${a} = ${result}`,
    typed: result, check: sameDigits(result), input: 'numeric', modes: ['read', 'listen', 'write'], value: Number(digitsOnly(result)), tip,
  }
}

// Stage 8: easy spoken math, with the hundreds, and fractions.
function math1(): DeckItem[] {
  const op = (a: number, sym: string, word: string, b: number, r: number) => sum(`${formatNumber(a)} ${sym} ${b}`, equalsWords(`${n(a)} ${word} ${n(b)}`, r), formatNumber(r))
  const fraction = 'Frações: ½ = un mezzo (a metade: la metà) · ⅓ = un terzo · ¼ = un quarto · ¾ = tre quarti · ⅔ = due terzi.'
  const frac = (id: string, shown: string, words: string, value: number) => heard(id, shown, words, value, fraction)
  return [
    op(2, '+', 'più', 3, 5), op(6, '+', 'più', 7, 13), op(10, '+', 'più', 20, 30), op(60, '+', 'più', 16, 76), op(100, '+', 'più', 200, 300), op(250, '+', 'più', 250, 500),
    op(9, '−', 'meno', 4, 5), op(20, '−', 'meno', 6, 14), op(50, '−', 'meno', 15, 35), op(100, '−', 'meno', 1, 99), op(1000, '−', 'meno', 100, 900),
    op(3, '×', 'per', 4, 12), op(5, '×', 'per', 5, 25), op(4, '×', 'per', 7, 28), op(10, '×', 'per', 10, 100), op(6, '×', 'per', 100, 600), op(6, '×', 'per', 11, 66),
    op(12, '÷', 'diviso', 3, 4), op(20, '÷', 'diviso', 4, 5), op(100, '÷', 'diviso', 10, 10), op(600, '÷', 'diviso', 2, 300), op(9, '÷', 'diviso', 3, 3), op(4, '÷', 'diviso', 4, 1),
    frac('half', '½', 'un mezzo, o la metà', 0.5), frac('third', '⅓', 'un terzo', 0.33), frac('quarter', '¼', 'un quarto', 0.25), frac('threeQuarters', '¾', 'tre quarti', 0.75), frac('twoThirds', '⅔', 'due terzi', 0.66),
    sum('½ × 10', 'la metà di dieci fa cinque', '5', fraction), sum('¼ × 100', 'un quarto di cento fa venticinque', '25', fraction),
  ]
}

// Stage 9: percentages, powers, roots, averages, decimals and signs.
function math2(): DeckItem[] {
  const powers = 'x² = al quadrato · x³ = al cubo · 2⁴ = due alla quarta'
  const roots = '√ = la radice quadrata di · ∛ = la radice cubica di'
  const pct = 'Porcentagem com artigo: il dieci per cento dei turisti. O verbo fica no singular.'
  const signs = '> maggiore di (maior que) · < minore di (menor que) · ≠ diverso da · = uguale a'
  const minus = 'Números negativos: meno tre.'
  const average = 'la media = a média. "Avere la media del sette" na escola é ter média 7: as notas vão até 10.'
  const decimal = (id: string, shown: string, words: string, value: number, tip: string): DeckItem => ({ id, shown, words, ...decimalCheck(shown), modes: ['read', 'listen', 'write'], value, tip })
  return [
    sum('10% de 50', 'il dieci per cento di cinquanta fa cinque', '5', pct), sum('50% de 80', 'il cinquanta per cento di ottanta fa quaranta', '40', pct),
    sum('25% de 200', 'il venticinque per cento di duecento fa cinquanta', '50', pct), heard('pct100', '100%', 'il cento per cento', 100, pct),
    { ...heard('pct15', '15%', 'il quindici per cento', 15, pct), check: sameDigits('15'), typed: '15', input: 'numeric', modes: ['read', 'hear', 'listen'] },
    sum('3²', 'tre al quadrato fa nove', '9', powers), sum('5²', 'cinque al quadrato fa venticinque', '25', powers), sum('10²', 'dieci al quadrato fa cento', '100', powers),
    sum('2³', 'due al cubo fa otto', '8', powers), sum('3³', 'tre al cubo fa ventisette', '27', powers), sum('10³', 'dieci al cubo fa mille', formatNumber(1000), powers),
    sum('2⁴', 'due alla quarta fa sedici', '16', powers), sum('2⁵', 'due alla quinta fa trentadue', '32', powers),
    sum('√9', 'la radice quadrata di nove fa tre', '3', roots), sum('√16', 'la radice quadrata di sedici fa quattro', '4', roots), sum('√100', 'la radice quadrata di cento fa dieci', '10', roots),
    sum('∛8', 'la radice cubica di otto fa due', '2', roots), sum('∛27', 'la radice cubica di ventisette fa tre', '3', roots),
    sum('média de 2, 4 e 6', 'la media di due e quattro e sei fa quattro', '4', average), sum('média de 10 e 20', 'la media di dieci e venti fa quindici', '15', average),
    decimal('d1.5', '1,5', 'uno virgola cinque', 1.5, 'virgola = vírgula.'), decimal('d0.25', '0,25', 'zero virgola venticinque', 0.25, 'Depois da virgola, dois algarismos se leem juntos: zero virgola venticinque.'),
    decimal('d3.14', '3,14', 'tre virgola quattordici', 3.14, 'π se diz pi greco: tre virgola quattordici.'),
    heard('neg3', '−3', 'meno tre', -3, minus), heard('neg5-8', '5 − 8 = −3', 'cinque meno otto fa meno tre', -3.1, minus), heard('x7', 'x = 7', 'ics uguale a sette', 7, 'A letra x se diz ics. Em mensagem, x quer dizer per: "x te".'),
    heard('ratio', '1/20', 'uno su venti', 0.5, 'Notas e proporções com su: otto su dieci = 8/10.'), heard('gt', '3 > 2', 'tre è maggiore di due', 3.2, signs), heard('lt', '2 < 5', 'due è minore di cinque', 2.5, signs), heard('ne', '7 ≠ 8', 'sette è diverso da otto', 7.8, signs),
  ]
}

// Stage 10: geometry words and areas.
function geometry(): DeckItem[] {
  const shapes = 'Formas: quadrato, rettangolo, triangolo, cerchio, ovale.'
  const solids = 'Sólidos: cubo, sfera, cilindro, piramide, cono.'
  const sizes = 'Medidas: la lunghezza (comprimento), la larghezza (largura), l\'altezza (altura), la profondità (profundidade): todas femininas.'
  const parts = 'Partes: lato, spigolo (aresta), vertice, angolo.'
  const list: [string, string, string, string][] = [
    ['m2', '20 m²', 'venti metri quadrati', 'm² = metri quadrati.'], ['m3', '3 m³', 'tre metri cubi', 'm³ = metri cubi.'], ['by', '5 m × 4 m (sala)', 'cinque metri per quattro', 'Dimensões com per, como na conta de vezes: cinque metri per quattro.'],
    ['area', 'área', "l'area, o la superficie", "l'area na aula de matemática; la superficie no anúncio do apartamento."], ['perimeter', 'perímetro', 'il perimetro', 'A força vai no ri: peRImetro.'], ['volume', 'volume', 'il volume', 'il volume, também o do som.'],
    ['square', 'quadrado', 'il quadrato', `${shapes} Quadro na parede é il quadro.`], ['rectangle', 'retângulo', 'il rettangolo', shapes], ['triangle', 'triângulo', 'il triangolo', shapes], ['circle', 'círculo', 'il cerchio', shapes], ['oval', 'oval', "l'ovale", shapes],
    ['radius', 'raio', 'il raggio', 'il raggio = o raio do círculo e o raio de sol. O raio da tempestade é il fulmine.'], ['diameter', 'diâmetro', 'il diametro', 'il raggio = o raio · il diametro = o diâmetro.'], ['angle', 'ângulo', "l'angolo", `${parts} l'angolo é também a esquina.`],
    ['right', 'ângulo reto (90°)', "l'angolo retto, o novanta gradi", 'retto = reto, só na geometria. Uma rua reta é una strada dritta.'], ['deg45', '45°', 'quarantacinque gradi', 'Ângulos se dizem em gradi.'],
    ['straight', 'linha reta', 'la linea retta', 'la linea retta, ou só la retta.'], ['parallel', 'linhas paralelas', 'le linee parallele', 'parallelo, com dois l primeiro e um depois.'],
    ['length', 'comprimento', 'la lunghezza', `${sizes} lungo = comprido.`], ['width', 'largura', 'la larghezza', sizes], ['height', 'altura', "l'altezza", sizes], ['depth', 'profundidade', 'la profondità', sizes],
    ['cube', 'cubo', 'il cubo', solids], ['sphere', 'esfera', 'la sfera', solids], ['cylinder', 'cilindro', 'il cilindro', `${solids} il cilindro é também a cartola.`], ['pyramid', 'pirâmide', 'la piramide', `${solids} Roma também tem uma: la piramide Cestia.`], ['cone', 'cone', 'il cono', `${solids} il cono é também a casquinha do sorvete.`],
    ['side', 'lado', 'il lato', parts], ['vertex', 'vértice', 'il vertice', parts], ['edge', 'aresta', 'lo spigolo', `${parts} lo spigolo é também a quina do móvel, onde o dedinho bate.`],
  ]
  return list.map(([id, shown, words, tip], i) => heard(id, shown, words, i + 1, tip))
}

/** The 30 cards of each stage, by stage id. Italy only has euros, so the accent changes nothing. */
export const ITALIAN_DECKS: Record<string, (uk: boolean) => DeckItem[]> = {
  numbers1, numbers2, times, dates, years, prices, measures, conversions: () => ITALIAN_CONVERSIONS, math1, math2, geometry,
}
