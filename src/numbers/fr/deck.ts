import type { DeckItem } from '../deck.ts'
import { mainWords as first, withoutResult } from '../ways.ts'
import { FRENCH_CONVERSIONS } from './conversions.ts'
import {
  casualPrice, dateToWords, equalsWords, formatNumber, formatPrice, itIs, MONTHS_PT, numberToFrench, priceToWords, timeToWords,
} from './words.ts'

// The decks of the numbers trail in the French course: the same eleven stages and ids as the
// English ones (../deck.ts), 30 cards each, about what trips a Brazilian in French: soixante-dix,
// quatre-vingts, un milliard, moins le quart, le premier mai… Other ways of saying it come after ", ou ".

const digitsOnly = (text: string) => text.replace(/\D/g, '')
const sameDigits = (expected: string) => (t: string) => t.trim() !== '' && digitsOnly(t) === digitsOnly(expected)
const n = numberToFrench

const POINT_NOTE = 'Certo! Só um detalhe: em francês o decimal usa vírgula, como no Brasil (12,50).'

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
const SEVENTIES = 'De 70 a 79: sessenta + 10, 11, 12… 70 = soixante-dix, 71 = soixante et onze, 77 = soixante-dix-sept. Na Bélgica e na Suíça, 70 é septante.'
const EIGHTIES = '80 = quatre-vingts (4 × 20), com s só quando é redondo: quatre-vingts, mas quatre-vingt-un.'
const NINETIES = 'De 90 a 99: oitenta + 10, 11, 12… 90 = quatre-vingt-dix, 91 = quatre-vingt-onze. Na Bélgica e na Suíça, 90 é nonante.'
const TIPS_1: Record<number, string> = {
  0: 'zéro, com acento.', 4: 'O r no fim de quatre quase some na fala rápida: "quat".', 6: 'six soa "sis" sozinho, "si" antes de consoante (six mois) e "siz" antes de vogal (six ans).',
  7: 'Em sept, o p não soa: "sét".', 10: 'dix soa "dis" sozinho, "di" antes de consoante (dix mois) e "diz" antes de vogal (dix ans).', 12: 'douze (12) e deux (2) começam igual: ouça o "ze" do fim.',
  13: 'treize (13) × trente (30). Ouça o fim: "ze" ou "t".', 14: 'quatorze (14) × quarante (40).', 15: 'quinze (15) × cinquante (50).', 16: 'seize (16) × six (6).', 17: 'De 17 a 19: dix + 7, 8, 9: dix-sept, dix-huit, dix-neuf.', 19: 'De 17 a 19: dix + 7, 8, 9: dix-sept, dix-huit, dix-neuf.',
  21: 'Com 1, entra o et: vingt et un, trente et un, até soixante et un. Com os outros, hífen: vingt-deux.', 22: 'O t de vingt soa em vingt-deux, mas não em vingt sozinho.', 30: 'treize (13) × trente (30). Ouça o fim: "ze" ou "t".', 50: 'quinze (15) × cinquante (50).',
  60: 'soixante: o x soa como ss.', 70: SEVENTIES, 71: SEVENTIES, 77: SEVENTIES, 80: EIGHTIES, 81: `${EIGHTIES} E sem et.`, 90: NINETIES, 91: NINETIES, 99: NINETIES,
  100: 'cent: o t não soa. Sem "un" antes.', 101: 'cent un, sem et e sem ligação entre os dois.', 200: 'cent ganha s quando é redondo: deux cents; com outro número depois, perde: deux cent dix.', 500: 'cinq cents, ao pé da letra "cinco centos".', 1000: 'mille, sem "un" e sem s: mille euros, deux mille.',
}
const CONFUSED_1: Record<number, number[]> = {
  6: [16, 7], 13: [30, 3], 14: [40, 4], 15: [50, 5], 16: [6, 60], 30: [13, 40], 50: [15, 500], 70: [60, 90], 71: [61, 91], 77: [67, 97], 80: [24, 90], 81: [80, 91], 90: [80, 70], 91: [81, 71], 99: [89, 79], 100: [101, 1000], 200: [102, 220],
}
const numbers1 = (): DeckItem[] =>
  [0, 4, 6, 7, 10, 12, 13, 14, 15, 16, 17, 19, 21, 22, 30, 50, 60, 70, 71, 77, 80, 81, 90, 91, 99, 100, 101, 200, 500, 1000]
    .map((v) => typedNumber(`n${v}`, formatNumber(v), n(v), v, TIPS_1[v], CONFUSED_1[v]?.map((c) => n(c))))

// Stage 2: thousands and millions, agreement with the noun and codes.
function numbers2(): DeckItem[] {
  const big = (v: number, other?: string, tip?: string) => typedNumber(`n${v}`, formatNumber(v), other ? `${n(v)}, ou ${other}` : n(v), v, tip)
  const scale = 'Cuidado: un milliard = 1 bilhão no Brasil; un billion = 1 trilhão no Brasil.'
  const women = 'Só o un muda no feminino: vingt et une pages, trente et une nuits. deux cents pages não muda.'
  const code = 'Números de quarto, de voo e de ônibus se dizem inteiros, como um número comum. Zero no meio não se lê.'
  return [
    big(1200, 'douze cents', 'mille deux cents. Nos preços e datas antigas também se ouve douze cents.'), big(1550), big(2000, undefined, 'mille nunca leva s: deux mille.'), big(3705), big(7016), big(10_000), big(15_500),
    big(80_000, undefined, 'Antes de mille, vingt e cent perdem o s: quatre-vingt mille, deux cent mille.'), big(100_000), big(276_000, undefined, 'Sem "e" em lugar nenhum: deux cent soixante-seize mille.'),
    big(500_000, 'un demi-million'), big(1_000_000, undefined, 'un million, deux millions, com s. Antes de substantivo leva de: un million de personnes.'), big(1_500_000, 'un million et demi'), big(23_000_000),
    big(1_000_000_000, undefined, scale), big(7_800_000_000, undefined, scale), big(1_000_000_000_000, undefined, scale),
    typedNumber('days21', '21 dias', 'vingt et un jours', 21, 'jour é masculino: vingt et un jours.', ['vingt et une jours', 'vingt-un jours']),
    typedNumber('years31', '31 anos', 'trente et un ans', 31, 'Idade e tempo contado: ans. Il a trente et un ans.', ['trente-un ans', 'trente et une ans']),
    typedNumber('nights41', '41 noites', 'quarante et une nuits', 41, women, ['quarante et un nuits', 'quarante-une nuits']),
    typedNumber('people200', '200 pessoas', 'deux cents personnes', 200, 'cent com s quando é redondo e tem número antes: deux cents personnes, mas deux cent dix personnes.', ['deux cent personne', 'cent deux personnes']),
    typedNumber('women500', '80 páginas', 'quatre-vingts pages', 80, 'quatre-vingts com s, porque é redondo: quatre-vingts pages, mas quatre-vingt-dix pages.', ['quatre-vingt-dix pages', 'huitante page']),
    typedNumber('room204', 'Quarto 204', 'chambre deux cent quatre', 204, `chambre = quarto de hotel. ${code}`),
    typedNumber('flight307', 'Voo 307', 'vol trois cent sept', 307, `vol = voo (e também roubo!). ${code}`),
    typedNumber('bus101', 'Ônibus 91', 'bus quatre-vingt-onze', 91, `bus: o s soa. ${code}`),
    typedNumber('phone', '01 70 45 80 96', 'zéro un, soixante-dix, quarante-cinq, quatre-vingts, quatre-vingt-seize', 170458096, 'Na França, o telefone se diz de dois em dois. No Quebec, algarismo por algarismo.'),
    typedNumber('agent', '007', 'zéro zéro sept', 7.5, 'James Bond em francês é zéro zéro sept.'),
    typedNumber('emergency', '112', 'cent douze, ou un un deux', 112, 'Emergência: 112 em toda a Europa (na França também 15, 17 e 18); no Quebec, 911 (neuf un un).'),
    { id: 'half', shown: '0,5', words: 'zéro virgule cinq', ...decimalCheck('0,5'), modes: ['read', 'listen', 'write'], value: 0.5, tip: 'O decimal usa vírgula, como no Brasil, e ela se lê virgule.' },
    { id: 'threeOhFive', shown: '3,05', words: 'trois virgule zéro cinq', ...decimalCheck('3,05'), modes: ['read', 'listen', 'write'], value: 3.05, tip: 'Depois da virgule, o zero se diz: trois virgule zéro cinq.' },
  ]
}

// Stage 3: times.
function times(): DeckItem[] {
  const tip = 'A palavra heure(s) nunca some: sept heures quarante-cinq (relógio) ou huit heures moins le quart (conversa). Por escrito, 7 h 45. No Quebec se ouve também moins quart.'
  const typedTime = (h: number, m: number) => (t: string) => digitsOnly(t).replace(/^0+/, '') === `${h}${String(m).padStart(2, '0')}`
  const clock = (h: number, m: number, i: number): DeckItem => {
    const { digital, traditional } = timeToWords(h, m)
    const words = digital === traditional ? digital : i % 2 ? `${traditional}, ou ${digital}` : `${digital}, ou ${traditional}`
    return { id: `t${h}-${m}`, shown: `${h}:${String(m).padStart(2, '0')}`, words, speech: itIs(first(words)), input: 'time', value: h * 60 + m, check: typedTime(h, m), modes: ['read', 'listen', 'write'], tip }
  }
  const regular = ([[7, 0], [9, 0], [1, 0], [3, 15], [6, 30], [10, 45], [8, 5], [4, 10], [11, 20], [2, 25], [1, 35], [5, 40], [9, 50], [7, 55],
    [6, 15], [1, 15], [3, 45], [10, 30], [8, 20], [4, 50], [11, 15], [1, 30]] as const).map(([h, m], i) => clock(h, m, i))
  const day = 'du matin = da manhã · de l\'après-midi = da tarde · du soir = da noite. O relógio de 24 horas é comum até na conversa: quinze heures, vingt heures trente.'
  const period = (h: number, shown: string, words: string, minutes = 0): DeckItem => {
    const mm = String(minutes).padStart(2, '0')
    return {
      id: `p${h}`, shown, words, speech: itIs(first(words)), input: 'time', value: h * 60 + 0.5, typed: `${h}:${mm}`, modes: ['read', 'listen', 'write'], tip: day,
      check: (t) => [`${h}${mm}`, `${h % 12}${mm}`].includes(digitsOnly(t).replace(/^0+/, '')),
    }
  }
  return [
    ...regular,
    period(5, '5:00 (manhã)', 'cinq heures du matin'), period(8, '8:00 (manhã)', 'huit heures du matin'), period(15, '15:00', 'trois heures de l\'après-midi, ou quinze heures'),
    period(20, '20:30', 'vingt heures trente, ou huit heures et demie du soir', 30), period(23, '23:00', 'onze heures du soir, ou vingt-trois heures'),
    { id: 'noon', shown: '12:00 (meio-dia)', words: 'midi', speech: 'Il est midi.', typed: '12:00', input: 'time', value: 720.1, check: (t) => digitsOnly(t) === '1200', modes: ['read', 'listen'], tip: 'midi = meio-dia, uma palavra só. "Entre midi et deux" é a hora do almoço.' },
    { id: 'midnight', shown: '00:00 (meia-noite)', words: 'minuit', speech: 'Il est minuit.', typed: '00:00', input: 'time', value: 0.1,
      check: (t) => digitsOnly(t) !== '' && ['0000', '1200', '2400'].includes(digitsOnly(t).padStart(4, '0')), modes: ['read', 'listen'], tip: 'minuit = meia-noite, uma palavra só.' },
    { id: 'noonHalf', shown: '12:30', words: 'midi et demi, ou midi trente', speech: 'Il est midi et demi.', typed: '12:30', input: 'time', value: 750, check: typedTime(12, 30), modes: ['read', 'listen', 'write'], tip: 'midi e minuit são masculinos: midi et demi, sem e. Com heure, demie: une heure et demie.' },
  ]
}

// Stage 4: dates (day and month), ordinals, floors and addresses.
function dates(): DeckItem[] {
  const tip = 'Com le e sem "de": le trois mars. Só o dia 1 é ordinal: le premier mai. "Em 3 de março" também é só le trois mars.'
  const date = (m: number, d: number): DeckItem => heard(`d${m}-${d}`, `${d} de ${MONTHS_PT[m]}`, dateToWords(m, d), m * 31 + d, tip)
  const days = ([[0, 1], [0, 6], [1, 2], [1, 14], [2, 3], [2, 21], [3, 15], [4, 8], [4, 1], [5, 24], [6, 14], [6, 28], [7, 16], [8, 18], [8, 11], [9, 12], [10, 11], [11, 25], [11, 31], [9, 7]] as const).map(([m, d]) => date(m, d))
  const floor = 'le rez-de-chaussée = o térreo (nos botões, RC ou RDC); le premier étage é o andar acima dele. No Quebec, o premier étage costuma ser o térreo.'
  const ordinals = 'O ordinal é o número + -ième: deuxième, troisième, quatrième. Só o primeiro foge: premier, première.'
  const quarter = 'arrondissement é o distrito de Paris: são 20, em caracol a partir do centro. Por escrito, 5e.'
  return [
    ...days,
    heard('ground', 'térreo', 'le rez-de-chaussée', 1000, floor), heard('o1', '1º andar', 'le premier étage', 1001, floor), heard('o2', '2º andar', 'le deuxième étage, ou le second étage', 1002, 'deuxième e second (o c soa como g) são a mesma coisa; second é mais usado quando só há dois.'),
    heard('o3', '3º andar', 'le troisième étage', 1003, ordinals), heard('o5', '5º distrito de Paris', 'le cinquième arrondissement', 1005, `${quarter} cinq ganha um u: cinquième.`),
    heard('o7', '1ª rua', 'la première rue', 1007, 'premier no masculino, première no feminino. Os outros ordinais não mudam: la deuxième rue.'), heard('o8', '9ª sinfonia', 'la neuvième symphonie', 1008, 'neuf troca o f por v: neuvième.'),
    heard('o10', '10º aniversário', 'le dixième anniversaire', 1010, 'anniversaire, com dois n. dixième soa "dizième".'), heard('o12', '21º andar', 'le vingt et unième étage', 1012, 'Depois de vinte, o 1 vira unième: vingt et unième, trente et unième.'),
    heard('address', '21, rue Victor Hugo', 'vingt et un, rue Victor Hugo', 1021, 'No endereço francês, o número vem antes da rua: 21, rue Victor Hugo.'),
  ]
}

// Stage 5: years, decades, centuries, av. J.-C. and apr. J.-C.
function years(): DeckItem[] {
  const tip = 'O ano se diz como um número comum: 1985 = mille neuf cent quatre-vingt-cinq. "Em 1985" = en 1985.'
  const year = (y: number): DeckItem => ({ ...typedNumber(`y${y}`, String(y), n(y), y, tip), speech: `En ${n(y)}.` })
  const decade = 'Décadas com número comum, sem s no número: les années quatre-vingt, les années trente.'
  const century = 'Séculos com ordinal: le dix-neuvième siècle. Por escrito, em romanos: le XIXe siècle.'
  const era = 'av. J.-C. = avant Jésus-Christ; apr. J.-C. = après Jésus-Christ.'
  return [
    ...[1431, 1500, 1608, 1715, 1789, 1804, 1822, 1889, 1905, 1950, 1968, 1977, 1998, 2000, 2008, 2015, 2026].map(year),
    heard('since', 'desde 1940', 'depuis mille neuf cent quarante', 1940.5, 'depuis = desde (e também "há": depuis deux ans = há dois anos).'),
    heard('fromTo', 'de 1914 a 1918', 'de mille neuf cent quatorze à mille neuf cent dix-huit', 1914.5, 'de … à … = de … a …'),
    heard('90s', 'anos 90', 'les années quatre-vingt-dix', 1990.5, decade), heard('80s', 'anos 80', 'les années quatre-vingt', 1980.5, decade),
    heard('20s', 'anos 20', 'les années vingt', 1920.5, `${decade} Os loucos anos 20 são les Années folles.`), heard('c15', 'século XV', 'le quinzième siècle', 1400.5, century), heard('c19', 'século XIX', 'le dix-neuvième siècle', 1800.5, century),
    heard('c21', 'século XXI', 'le vingt et unième siècle', 2000.6, century), heard('c5', 'século I', 'le premier siècle', 0.5, century),
    heard('bc500', '52 a. C.', 'cinquante-deux avant Jésus-Christ', -52, `${era} Em 52 a. C. Júlio César venceu os gauleses em Alésia.`), heard('ad79', '79 d. C.', 'soixante-dix-neuf après Jésus-Christ', 79, era),
    heard('oct12', '14/07/1789', 'le quatorze juillet mille sept cent quatre-vingt-neuf', 1789.5, 'Data completa sem nenhum "de": le quatorze juillet mille sept cent quatre-vingt-neuf (a tomada da Bastilha).'),
    heard('born', 'nascido em 1958', 'né en mille neuf cent cinquante-huit', 1958, 'je suis né en = nasci em. Mulher: née.'),
  ]
}

// Stage 6: prices, in the currency of the accent: euros (France) or dollars (Quebec).
function prices(quebec: boolean): DeckItem[] {
  const tip = quebec
    ? 'No Quebec: dollar e cent (o t do fim soa: "sent"). No dia a dia, douze et cinquante; na gíria, piastre ("piasse") = dólar.'
    : 'euro e centime. No dia a dia: douze euros cinquante. Euro começa por vogal, então liga com o número: deux euros soa "dezerrô".'
  const slang = quebec ? 'Na gíria do Quebec, une piastre (diz-se "piasse") é um dólar.' : 'Na gíria: dix balles = dez euros. Cinco euros são cinq balles.'
  const price = (cents: number, casual = false, special?: string): DeckItem => {
    const full = priceToWords(cents, quebec)
    const everyday = casualPrice(cents, quebec)
    return {
      id: `c${cents}`, shown: formatPrice(cents, quebec), words: casual ? `${everyday}, ou ${full}` : full, speech: `Ça coûte ${casual ? everyday : full}.`, value: cents, check: (t) => parseFrenchPrice(t) === cents,
      note: (t) => (/\.\d{1,2}\D*$/.test(t.trim()) ? POINT_NOTE : undefined), input: 'decimal', modes: ['read', 'listen', 'write'], tip: special ?? tip,
    }
  }
  return [
    price(50), price(20), price(99), price(100), price(150, true), price(225, true), price(350, true), price(475, true), price(699, true), price(899, true),
    price(1000, false, slang), price(1250, true), price(1500), price(1599, true), price(1995, true), price(2100), price(2500), price(2990, true), price(4550, true), price(5000),
    price(7000, false, SEVENTIES), price(7750, true, SEVENTIES), price(8000, false, EIGHTIES), price(9900, false, NINETIES), price(10_000), price(15_000), price(20_000), price(150_000), price(1_200_000),
    price(100_000_000, false, quebec ? 'million leva de antes da moeda: un million de dollars.' : 'million leva de antes da moeda: un million d\'euros.'),
  ]
}

/** "1 299,99 €", "1.299,99", "1299.99" or "12" as cents. */
export function parseFrenchPrice(text: string): number | null {
  const t = text.replace(/[$€\s]/g, '')
  const normalized = /^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t.replace(',', '.')
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null
  const [whole, frac = ''] = normalized.split('.')
  return Number(whole) * 100 + Number(frac.padEnd(2, '0'))
}

// Stage 7: measures of the metric system, with the ways of saying halves and quarters.
function measures(): DeckItem[] {
  const half = 'demi antes do substantivo leva hífen e não muda: une demi-heure, un demi-litre. Depois, concorda: une heure et demie, un litre et demi.'
  const market = 'Na feira: un kilo de, une livre de (500 g), cent grammes de, une douzaine de. Depois da quantidade, sempre de.'
  const height = 'Altura: je mesure un mètre soixante-quinze. Peso: je pèse soixante-dix kilos.'
  const time = 'Tempo: une demi-heure, un quart d\'heure, trois quarts d\'heure.'
  const m = (id: string, shown: string, words: string, tip: string, value: number) => heard(id, shown, words, value, tip)
  return [
    m('km5', '5 km', 'cinq kilomètres', 'kilomètre, masculino como em português.', 5), m('km1.5', '1,5 km', 'un kilomètre et demi, ou un virgule cinq kilomètre', half, 1.5),
    m('km21', '21 km', 'vingt et un kilomètres', 'Com 1, entra o et: vingt et un.', 21), m('m100', '100 m', 'cent mètres', 'cent, sem "un" antes.', 100), m('m1', '1 m', 'un mètre', 'un mètre, une heure.', 1),
    m('m0.5', '0,5 m', 'cinquante centimètres, ou un demi-mètre', half, 0.5), m('cm30', '30 cm', 'trente centimètres', 'centimètre, com acento grave.', 30), m('mm5', '5 mm', 'cinq millimètres', 'millimètre, com dois l.', 5.01),
    m('m2', '60 m²', 'soixante mètres carrés', 'm² = mètres carrés. É assim que se mede um apartamento.', 60), m('h1.75', '1,75 m (altura)', 'un mètre soixante-quinze', height, 1.75),
    m('kg1', '1 kg', 'un kilo', market, 1.01), m('kg0.5', '500 g (½ kg)', 'une livre, ou cinq cents grammes', 'Na França, une livre é meio quilo. Não confunda com un livre, um livro.', 0.51), m('kg0.25', '250 g', 'deux cent cinquante grammes, ou une demi-livre', market, 0.25),
    m('kg2', '2 kg', 'deux kilos', market, 2), m('kg1.5', '1,5 kg', 'un kilo et demi', half, 1.51), m('kg70', '70 kg (peso)', 'soixante-dix kilos', height, 70),
    m('g200', '200 g', 'deux cents grammes', 'gramme, com dois m.', 200), m('dozen', '12 ovos', 'une douzaine d\'œufs', 'œuf no singular soa com f; no plural, œufs soa só "ê" fechado, com os lábios em bico.', 12), m('halfDozen', '6 ovos', 'une demi-douzaine d\'œufs', half, 6),
    m('l1', '1 L', 'un litre', 'un litre de lait.', 1.02), m('l0.5', '½ L', 'un demi-litre', `${half} No bar, un demi é um chope de 250 ml!`, 0.52), m('l2.5', '2,5 L', 'deux litres et demi, ou deux virgule cinq litres', half, 2.5), m('ml250', '250 ml', 'deux cent cinquante millilitres, ou vingt-cinq centilitres', 'Nas garrafas e nos bares usa-se centilitre (cl): 25 cl, 33 cl, 75 cl.', 250),
    m('c25', '25 °C', 'vingt-cinq degrés', 'Il fait vingt-cinq degrés = Está fazendo 25 graus.', 25), m('c-5', '−5 °C', 'moins cinq degrés, ou moins cinq', 'Il fait moins cinq = Está fazendo 5 abaixo de zero.', -5), m('c38', '38 °C (febre)', 'trente-huit de fièvre', 'J\'ai trente-huit de fièvre = Estou com 38 de febre.', 38),
    m('kmh100', '100 km/h', 'cent kilomètres à l\'heure, ou cent kilomètres-heure', 'à l\'heure ou kilomètres-heure = por hora.', 100.2), m('min30', '30 min', 'une demi-heure, ou trente minutes', time, 30.1), m('min15', '15 min', 'un quart d\'heure, ou quinze minutes', time, 15), m('min90', '90 min', 'une heure et demie, ou quatre-vingt-dix minutes', time, 90),
  ]
}

const MATH_TIP = 'plus (o s soa) = mais · moins = menos · fois = vezes · divisé par = dividido por · égale = é igual a. Na conversa: deux et deux font quatre.'

/** "3 + 4 = 7": shown with digits, said in words, asked by sound or in words. */
function sum(a: string, words: string, result: string, tip = MATH_TIP): DeckItem {
  return {
    id: `m${a}`, shown: `${a} = ${result}`, words, speech: `Combien font ${withoutResult(first(words))} ?`, question: `${a} = ?`, reveal: `${a} = ${result}`,
    typed: result, check: sameDigits(result), input: 'numeric', modes: ['read', 'listen', 'write'], value: Number(digitsOnly(result)), tip,
  }
}

// Stage 8: easy spoken math, with the hundreds, and fractions.
function math1(): DeckItem[] {
  const op = (a: number, sym: string, word: string, b: number, r: number) => sum(`${formatNumber(a)} ${sym} ${b}`, equalsWords(`${n(a)} ${word} ${n(b)}`, r), formatNumber(r))
  const fraction = 'Frações: ½ = un demi (a metade: la moitié) · ⅓ = un tiers · ¼ = un quart · ¾ = trois quarts · ⅔ = deux tiers.'
  const frac = (id: string, shown: string, words: string, value: number) => heard(id, shown, words, value, fraction)
  return [
    op(2, '+', 'plus', 3, 5), op(7, '+', 'plus', 8, 15), op(10, '+', 'plus', 20, 30), op(60, '+', 'plus', 15, 75), op(100, '+', 'plus', 200, 300), op(250, '+', 'plus', 250, 500),
    op(9, '−', 'moins', 4, 5), op(20, '−', 'moins', 6, 14), op(50, '−', 'moins', 15, 35), op(100, '−', 'moins', 1, 99), op(1000, '−', 'moins', 100, 900),
    op(3, '×', 'fois', 4, 12), op(5, '×', 'fois', 5, 25), op(4, '×', 'fois', 20, 80), op(10, '×', 'fois', 10, 100), op(7, '×', 'fois', 100, 700), op(6, '×', 'fois', 11, 66),
    op(12, '÷', 'divisé par', 3, 4), op(20, '÷', 'divisé par', 4, 5), op(100, '÷', 'divisé par', 10, 10), op(600, '÷', 'divisé par', 2, 300), op(9, '÷', 'divisé par', 3, 3), op(4, '÷', 'divisé par', 4, 1),
    frac('half', '½', 'un demi, ou la moitié', 0.5), frac('third', '⅓', 'un tiers', 0.33), frac('quarter', '¼', 'un quart', 0.25), frac('threeQuarters', '¾', 'trois quarts', 0.75), frac('twoThirds', '⅔', 'deux tiers', 0.66),
    sum('½ × 10', 'la moitié de dix égale cinq', '5', fraction), sum('¼ × 100', 'le quart de cent égale vingt-cinq', '25', fraction),
  ]
}

// Stage 9: percentages, powers, roots, averages, decimals and signs.
function math2(): DeckItem[] {
  const powers = 'x² = au carré · x³ = au cube · 2⁴ = deux puissance quatre'
  const roots = '√ = la racine carrée de · ∛ = la racine cubique de'
  const pct = 'Porcentagem sem artigo: dix pour cent des touristes.'
  const signs = '> supérieur à (maior que) · < inférieur à (menor que) · ≠ différent de · = égal à'
  const minus = 'Números negativos: moins trois.'
  const average = 'la moyenne = a média. "Avoir la moyenne" na escola é tirar pelo menos 10, porque as notas vão até 20.'
  const decimal = (id: string, shown: string, words: string, value: number, tip: string): DeckItem => ({ id, shown, words, ...decimalCheck(shown), modes: ['read', 'listen', 'write'], value, tip })
  return [
    sum('10% de 50', 'dix pour cent de cinquante égale cinq', '5', pct), sum('50% de 80', 'cinquante pour cent de quatre-vingts égale quarante', '40', pct),
    sum('25% de 200', 'vingt-cinq pour cent de deux cents égale cinquante', '50', pct), heard('pct100', '100%', 'cent pour cent', 100, pct),
    { ...heard('pct15', '15%', 'quinze pour cent', 15, pct), check: sameDigits('15'), typed: '15', input: 'numeric', modes: ['read', 'hear', 'listen'] },
    sum('3²', 'trois au carré égale neuf', '9', powers), sum('5²', 'cinq au carré égale vingt-cinq', '25', powers), sum('10²', 'dix au carré égale cent', '100', powers),
    sum('2³', 'deux au cube égale huit', '8', powers), sum('3³', 'trois au cube égale vingt-sept', '27', powers), sum('10³', 'dix au cube égale mille', formatNumber(1000), powers),
    sum('2⁴', 'deux puissance quatre égale seize', '16', powers), sum('2⁵', 'deux puissance cinq égale trente-deux', '32', powers),
    sum('√9', 'la racine carrée de neuf égale trois', '3', roots), sum('√16', 'la racine carrée de seize égale quatre', '4', roots), sum('√100', 'la racine carrée de cent égale dix', '10', roots),
    sum('∛8', 'la racine cubique de huit égale deux', '2', roots), sum('∛27', 'la racine cubique de vingt-sept égale trois', '3', roots),
    sum('média de 2, 4 e 6', 'la moyenne de deux et quatre et six égale quatre', '4', average), sum('média de 10 e 20', 'la moyenne de dix et vingt égale quinze', '15', average),
    decimal('d1.5', '1,5', 'un virgule cinq', 1.5, 'virgule = vírgula.'), decimal('d0.25', '0,25', 'zéro virgule vingt-cinq', 0.25, 'Depois da virgule, dois algarismos se leem juntos: zéro virgule vingt-cinq.'),
    decimal('d3.14', '3,14', 'trois virgule quatorze', 3.14, 'π (pi) ≈ trois virgule quatorze.'),
    heard('neg3', '−3', 'moins trois', -3, minus), heard('neg5-8', '5 − 8 = −3', 'cinq moins huit égale moins trois', -3.1, minus), heard('x7', 'x = 7', 'x égale sept', 7, 'A letra x se diz "iks".'),
    heard('ratio', '1/20', 'un sur vingt', 0.5, 'Notas e proporções com sur: douze sur vingt = 12/20.'), heard('gt', '3 > 2', 'trois est supérieur à deux', 3.2, signs), heard('lt', '2 < 5', 'deux est inférieur à cinq', 2.5, signs), heard('ne', '7 ≠ 8', 'sept est différent de huit', 7.8, signs),
  ]
}

// Stage 10: geometry words and areas.
function geometry(): DeckItem[] {
  const shapes = 'Formas: carré, rectangle, triangle, cercle, ovale.'
  const solids = 'Sólidos: cube, sphère, cylindre, pyramide, cône.'
  const sizes = 'Medidas: la longueur (comprimento), la largeur (largura), la hauteur (altura), la profondeur (profundidade): todas femininas.'
  const parts = 'Partes: côté, arête (aresta), sommet (vértice), angle.'
  const list: [string, string, string, string][] = [
    ['m2', '20 m²', 'vingt mètres carrés', 'm² = mètres carrés.'], ['m3', '3 m³', 'trois mètres cubes', 'm³ = mètres cubes.'], ['by', '5 m × 4 m (sala)', 'cinq mètres sur quatre', 'Dimensões com sur: cinq mètres sur quatre.'],
    ['area', 'área', 'la surface, ou l\'aire', 'la surface no dia a dia; l\'aire (feminino) na aula de matemática.'], ['perimeter', 'perímetro', 'le périmètre', 'le périmètre = o perímetro.'], ['volume', 'volume', 'le volume', 'le volume, também o do som.'],
    ['square', 'quadrado', 'le carré', shapes], ['rectangle', 'retângulo', 'le rectangle', shapes], ['triangle', 'triângulo', 'le triangle', shapes], ['circle', 'círculo', 'le cercle', shapes], ['oval', 'oval', 'l\'ovale', shapes],
    ['radius', 'raio', 'le rayon', 'le rayon = o raio, e também a prateleira ou a seção do supermercado.'], ['diameter', 'diâmetro', 'le diamètre', 'le rayon = o raio · le diamètre = o diâmetro.'], ['angle', 'ângulo', 'l\'angle', parts],
    ['right', 'ângulo reto (90°)', 'l\'angle droit, ou quatre-vingt-dix degrés', 'angle droit = ângulo reto.'], ['deg45', '45°', 'quarante-cinq degrés', 'Ângulos se dizem em degrés.'],
    ['straight', 'linha reta', 'la ligne droite', 'droit, droite = reto, reta, e também direito: tout droit = sempre em frente.'], ['parallel', 'linhas paralelas', 'les lignes parallèles', 'parallèle, com dois l primeiro e um depois.'],
    ['length', 'comprimento', 'la longueur', sizes], ['width', 'largura', 'la largeur', `${sizes} large em francês é largo mesmo.`], ['height', 'altura', 'la hauteur', `${sizes} O h de hauteur bloqueia a ligação: la hauteur.`], ['depth', 'profundidade', 'la profondeur', sizes],
    ['cube', 'cubo', 'le cube', solids], ['sphere', 'esfera', 'la sphère', solids], ['cylinder', 'cilindro', 'le cylindre', solids], ['pyramid', 'pirâmide', 'la pyramide', `${solids} A do Louvre é la pyramide du Louvre.`], ['cone', 'cone', 'le cône', solids],
    ['side', 'lado', 'le côté', parts], ['vertex', 'vértice', 'le sommet', `${parts} le sommet é também o topo da montanha.`], ['edge', 'aresta', 'l\'arête', `${parts} arête é também a espinha do peixe.`],
  ]
  return list.map(([id, shown, words, tip], i) => heard(id, shown, words, i + 1, tip))
}

/** The 30 cards of each stage, by stage id. */
export const FRENCH_DECKS: Record<string, (quebec: boolean) => DeckItem[]> = {
  numbers1: () => numbers1(), numbers2: () => numbers2(), times: () => times(), dates: () => dates(), years: () => years(), prices, measures: () => measures(), conversions: () => FRENCH_CONVERSIONS,
  math1: () => math1(), math2: () => math2(), geometry: () => geometry(),
}
