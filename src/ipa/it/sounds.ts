import { italianIpa } from '../../content/it/ipa.ts'
import type { Stage } from '../camping.ts'
import type { MinimalPair, PtMatch, Sound, SoundKind } from '../sounds.ts'

// The sounds of Italian compared with Brazilian Portuguese. The course has one accent, so both
// transcriptions of each example are the same, and come from the code that writes the IPA of the
// cards. A long consonant (the double letters) is a sound of its own here, because it changes the
// word: nonno and nono.

const ex = (word: string) => ({ word, us: italianIpa(word), uk: italianIpa(word) })

const sound = (id: string, symbol: string, kind: SoundKind, match: PtMatch, words: [string, string, string], pt: string, tip?: string): Sound => ({
  id, us: symbol, uk: symbol, kind, match, pt, examples: words.map(ex), ...(tip ? { tip } : {}),
})

export const ITALIAN_SOUNDS: Sound[] = [
  // The ones that give a Brazilian away
  sound('tt', 'tt', 'consonant', 'new', ['gatto', 'notte', 'tutto'], 'Dois t: a língua encosta nos dentes, espera um instante e só então solta. Gat-to.',
    'Letra dobrada dura o dobro. Diga a palavra em dois pedaços, com uma paradinha no meio.'),
  sound('nn', 'nn', 'consonant', 'new', ['nonno', 'anno', 'penna'], 'Dois n: segure o "n" cantando, como em "nnn", e só depois abra a vogal. Non-no.',
    'A vogal antes não fica nasal: anno começa com "a" aberto, não com "ã".'),
  sound('ss', 'ss', 'consonant', 'new', ['rosso', 'spesso', 'basso'], 'Dois s: o som de "sapo", esticado. Ros-so.', 'Com um s só entre vogais, o som costuma ser de "z": rosa.'),
  sound('r', 'r', 'consonant', 'close', ['Roma', 'mare', 'porta'], 'O "r" de "caro": a ponta da língua bate atrás dos dentes, em qualquer lugar da palavra.',
    'No começo também: Roma nunca soa "Homa". E no meio nada de "r" caipira: por-ta.'),
  sound('ts', 'ts', 'consonant', 'new', ['pizza', 'grazie', 'stazione'], 'O z mais comum: um "t" e um "s" juntos, como em "tsé-tsé".', 'Pizza você já diz certo! O z de grazie e stazione é igual: não é "grássie".'),
  // Vowels
  sound('a', 'a', 'vowel', 'same', ['pane', 'mano', 'casa'], 'Como o "a" de "casa", sempre aberto.', 'Antes de m e n ele não fica nasal: pane não é "pãne".'),
  sound('e-closed', 'e', 'vowel', 'same', ['sera', 'mela', 'tre'], 'Como o "ê" de "você".', 'No fim da palavra o e continua "e": latte não é "lati".'),
  sound('e-open', 'ɛ', 'vowel', 'same', ['bene', 'sette', 'cielo'], 'Como o "é" de "pé".', 'A escrita só avisa no fim da palavra: caffè. No meio, o ouvido aprende: bene.'),
  sound('i', 'i', 'vowel', 'same', ['vino', 'libro', 'dito'], 'Como o "i" de "vida".', 'Antes dele, o t e o d não chiam: dito não é "djito".'),
  sound('o-closed', 'o', 'vowel', 'same', ['sole', 'sonno', 'nome'], 'Como o "ô" de "avô".', 'No fim da palavra o o continua "o": sonno não é "sonu".'),
  sound('o-open', 'ɔ', 'vowel', 'same', ['otto', 'porta', 'notte'], 'Como o "ó" de "pó".', 'Muitas palavras têm o ó onde o português tem "oi": notte, otto.'),
  sound('u', 'u', 'vowel', 'same', ['luna', 'tutto', 'uno'], 'Como o "u" de "lua".', 'Antes de n ele não fica nasal: luna não é "lũna".'),
  // More long consonants and the glides
  sound('ll', 'll', 'consonant', 'new', ['bello', 'palla', 'pollo'], 'Dois l: a ponta da língua fica encostada atrás dos dentes por mais tempo. Bel-lo.', 'O primeiro l não vira "u": bello não é "béulo".'),
  sound('pp', 'pp', 'consonant', 'new', ['cappello', 'troppo', 'coppia'], 'Dois p: feche os lábios, segure o ar e solte. Trop-po.'),
  sound('kk', 'kk', 'consonant', 'new', ['bocca', 'pacco', 'occhi'], 'Dois c com som de "k": pare um instante no fundo da boca e solte. Boc-ca.', 'cch também soa assim: occhi.'),
  sound('rr', 'rr', 'consonant', 'new', ['terra', 'carro', 'birra'], 'O "r" que treme: a ponta da língua vibra várias vezes, como o locutor de futebol no "rrr".', 'Nunca é o "rr" de "carro" em português, raspado na garganta.'),
  sound('ttch', 'ttʃ', 'consonant', 'new', ['faccia', 'braccio', 'cappuccino'], 'O "tch" com uma parada antes: fat-tcha. Escreve-se cc antes de e e i.', 'O i de faccia não soa: só avisa que o c é "tch".'),
  sound('ddj', 'ddʒ', 'consonant', 'new', ['oggi', 'viaggio', 'formaggio'], 'O "dj" com uma parada antes: od-dji. Escreve-se gg antes de e e i.', 'O i de viaggio não soa: "viad-djo".'),
  sound('j-glide', 'j', 'consonant', 'same', ['ieri', 'fiore', 'piano'], 'Um "i" rápido, colado na vogal: fio-re em dois pedaços, não três.'),
  sound('w', 'w', 'consonant', 'same', ['acqua', 'uomo', 'quattro'], 'O "u" rápido de "quatro".', 'qu soa sempre "ku": qui é "kui", nunca "ki".'),
  // Consonants to watch
  sound('tch', 'tʃ', 'consonant', 'close', ['ciao', 'cena', 'dieci'], 'Como o "tch" de "tchau". É o c antes de e e i.', 'Cena não é "sena". Em cia, cio, ciu, o i só avisa: ciao é "tchao".'),
  sound('dj', 'dʒ', 'consonant', 'close', ['gelato', 'giorno', 'pagina'], 'Como o "d" de "dia" no sotaque paulista: "dj". É o g antes de e e i.', 'Não é o "j" de "janela": gelato é "djelato".'),
  sound('k', 'k', 'consonant', 'same', ['chiave', 'amico', 'che'], 'Como o "c" de "casa". Antes de e e i se escreve ch.', 'ch nunca chia: che é "ke" e chi é "ki".'),
  sound('g', 'ɡ', 'consonant', 'same', ['lago', 'spaghetti', 'gonna'], 'Como o "g" de "gato". Antes de e e i se escreve gh.', 'gh é "g" duro: spaghetti, laghi.'),
  sound('sh', 'ʃ', 'consonant', 'same', ['pesce', 'uscita', 'sciarpa'], 'Como o "ch" de "chá". É o sc antes de e e i.', 'Entre vogais ele é sempre longo: pesce é "pech-che".'),
  sound('ly', 'ʎ', 'consonant', 'close', ['figlio', 'luglio', 'foglia'], 'É a escrita gli: como o "lh" de "filho", com a língua bem colada no céu da boca e mais longo.', 'Nunca é "gui-li": figlio é "fi-lho", com o lh esticado.'),
  sound('ny', 'ɲ', 'consonant', 'close', ['bagno', 'gnocchi', 'montagna'], 'É a escrita gn: como o "nh" de "manhã", com a língua bem apoiada e mais longo.', 'Gnocchi começa com "nh": "nhók-ki".'),
  sound('z', 'z', 'consonant', 'same', ['rosa', 'casa', 'sbaglio'], 'Como o "z" de "zebra". É o s sozinho entre vogais e o s antes de b, d, g, l, m, n, v.', 'No sul da Itália se ouve casa também com som de "s". Os dois valem.'),
  sound('dz', 'dz', 'consonant', 'new', ['zero', 'zaino', 'pranzo'], 'O outro z: um "d" e um "z" juntos, com voz.', 'A escrita não diz qual dos dois sons o z tem. No começo da palavra é quase sempre este.'),
  sound('t', 't', 'consonant', 'close', ['tu', 'tempo', 'parti'], 'Como o "t" de "tatu", com a língua nos dentes.', 'Antes de i nunca chia: parti não é "partchi".'),
  sound('d', 'd', 'consonant', 'close', ['dove', 'lunedì', 'dito'], 'Como o "d" de "dado".', 'Antes de i nunca chia: lunedì não é "lunedji".'),
  // The rest
  sound('s', 's', 'consonant', 'same', ['sole', 'sera', 'festa'], 'Como o "s" de "sapo". No começo da palavra e antes de c, f, p, q, t.', 'Antes de consoante não chia, como no sotaque carioca: festa é "fés-ta".'),
  sound('p', 'p', 'consonant', 'same', ['pane', 'capo', 'porta'], 'Como o "p" de "pato".'),
  sound('b', 'b', 'consonant', 'same', ['bene', 'libro', 'bar'], 'Como o "b" de "bola".'),
  sound('f', 'f', 'consonant', 'same', ['fare', 'caffè', 'fiore'], 'Como o "f" de "faca".'),
  sound('v', 'v', 'consonant', 'same', ['vino', 'nove', 'uovo'], 'Como o "v" de "vaca".'),
  sound('m', 'm', 'consonant', 'close', ['mare', 'nome', 'tempo'], 'Como o "m" de "mão". No meio da palavra os lábios fecham de verdade: tem-po.', 'A vogal antes dele não fica nasal: tempo não é "tẽpo".'),
  sound('n', 'n', 'consonant', 'close', ['nove', 'pane', 'mano'], 'Como o "n" de "nada".', 'A vogal antes dele não fica nasal: mano não é "mãno".'),
  sound('l', 'l', 'consonant', 'close', ['luna', 'sale', 'dolce'], 'Como o "l" de "lua", também antes de consoante.', 'Nunca vira "u": dolce não é "doutche", e il não é "iu".'),
]

/** Sounds that are easy to mix up, used to build wrong options. */
export const ITALIAN_CONFUSABLE: Record<string, string[]> = {
  tt: ['t', 'd'], nn: ['n', 'ny'], ss: ['s', 'z'], r: ['rr', 'l'], ts: ['dz', 's'], a: ['e-open', 'o-open'], 'e-closed': ['e-open', 'i'], 'e-open': ['e-closed', 'a'], i: ['e-closed', 'j-glide'],
  'o-closed': ['o-open', 'u'], 'o-open': ['o-closed', 'a'], u: ['o-closed', 'w'], ll: ['l', 'ly'], pp: ['p', 'b'], kk: ['k', 'g'], rr: ['r', 'll'], ttch: ['tch', 'sh'], ddj: ['dj', 'ttch'],
  'j-glide': ['i', 'ly'], w: ['u', 'v'], tch: ['sh', 'k', 'ttch'], dj: ['ddj', 'g', 'tch'], k: ['kk', 'tch'], g: ['dj', 'k'], sh: ['tch', 's'], ly: ['l', 'll'], ny: ['n', 'nn'],
  z: ['s', 'ss'], dz: ['ts', 'z'], t: ['tt', 'd', 'tch'], d: ['t', 'dj'], s: ['z', 'ss', 'sh'], p: ['pp', 'b'], b: ['p', 'v'], f: ['v', 'p'], v: ['f', 'b'], m: ['n', 'b'], n: ['nn', 'm'], l: ['ll', 'r'],
}

/** Pairs of words that differ by one sound. */
export const ITALIAN_PAIRS: MinimalPair[] = [
  { a: 'notte', b: 'note', sounds: ['tt', 't'], ptA: 'noite', ptB: 'notas' },
  { a: 'fatto', b: 'fato', sounds: ['tt', 't'], ptA: 'feito', ptB: 'destino' },
  { a: 'nonno', b: 'nono', sounds: ['nn', 'n'], ptA: 'avô', ptB: 'nono (9º)' },
  { a: 'penna', b: 'pena', sounds: ['nn', 'n'], ptA: 'caneta', ptB: 'pena, castigo' },
  { a: 'sonno', b: 'sono', sounds: ['nn', 'n'], ptA: 'sono', ptB: 'eu sou' },
  { a: 'cassa', b: 'casa', sounds: ['ss', 'z'], ptA: 'caixa', ptB: 'casa' },
  { a: 'rossa', b: 'rosa', sounds: ['ss', 'z'], ptA: 'vermelha', ptB: 'rosa' },
  { a: 'palla', b: 'pala', sounds: ['ll', 'l'], ptA: 'bola', ptB: 'pá' },
  { a: 'cappello', b: 'capello', sounds: ['pp', 'p'], ptA: 'chapéu', ptB: 'fio de cabelo' },
  { a: 'coppia', b: 'copia', sounds: ['pp', 'p'], ptA: 'casal', ptB: 'cópia' },
  { a: 'ecco', b: 'eco', sounds: ['kk', 'k'], ptA: 'aqui está', ptB: 'eco' },
  { a: 'carro', b: 'caro', sounds: ['rr', 'r'], ptA: 'carroça', ptB: 'caro' },
  { a: 'mare', b: 'male', sounds: ['r', 'l'], ptA: 'mar', ptB: 'mal' },
  { a: 'pera', b: 'pela', sounds: ['r', 'l'], ptA: 'pera', ptB: 'descasca' },
  { a: 'pazzo', b: 'passo', sounds: ['ts', 'ss'], ptA: 'louco', ptB: 'passo' },
  { a: 'tazza', b: 'tassa', sounds: ['ts', 'ss'], ptA: 'xícara', ptB: 'imposto' },
  { a: 'è', b: 'e', sounds: ['e-open', 'e-closed'], ptA: 'é', ptB: 'e' },
  { a: 'ho', b: 'o', sounds: ['o-open', 'o-closed'], ptA: 'eu tenho', ptB: 'ou' },
  { a: 'vino', b: 'vano', sounds: ['i', 'a'], ptA: 'vinho', ptB: 'vão, inútil' },
  { a: 'luna', b: 'lana', sounds: ['u', 'a'], ptA: 'lua', ptB: 'lã' },
  { a: 'chi', b: 'ci', sounds: ['k', 'tch'], ptA: 'quem', ptB: 'nos; lá' },
  { a: 'china', b: 'Cina', sounds: ['k', 'tch'], ptA: 'inclinada', ptB: 'China' },
  { a: 'gallo', b: 'giallo', sounds: ['g', 'dj'], ptA: 'galo', ptB: 'amarelo' },
  { a: 'cielo', b: 'gelo', sounds: ['tch', 'dj'], ptA: 'céu', ptB: 'gelo' },
  { a: 'scena', b: 'cena', sounds: ['sh', 'tch'], ptA: 'cena de filme', ptB: 'jantar' },
  { a: 'sci', b: 'sì', sounds: ['sh', 's'], ptA: 'esqui', ptB: 'sim' },
  { a: 'figlia', b: 'fila', sounds: ['ly', 'l'], ptA: 'filha', ptB: 'fila' },
  { a: 'foglia', b: 'folla', sounds: ['ly', 'll'], ptA: 'folha', ptB: 'multidão' },
  { a: 'sogno', b: 'sono', sounds: ['ny', 'n'], ptA: 'sonho', ptB: 'eu sou' },
  { a: 'due', b: 'tue', sounds: ['d', 't'], ptA: 'dois', ptB: 'tuas' },
  { a: 'quando', b: 'quanto', sounds: ['d', 't'], ptA: 'quando', ptB: 'quanto' },
  { a: 'pasta', b: 'basta', sounds: ['p', 'b'], ptA: 'macarrão', ptB: 'chega' },
  { a: 'fino', b: 'vino', sounds: ['f', 'v'], ptA: 'fino', ptB: 'vinho' },
  { a: 'mano', b: 'nano', sounds: ['m', 'n'], ptA: 'mão', ptB: 'anão' },
  { a: 'uova', b: 'uva', sounds: ['w', 'u'], ptA: 'ovos', ptB: 'uva' },
]

/** Transcriptions of the words of the pairs, the same in both slots. */
export const ITALIAN_PAIR_IPA: Record<string, [string, string]> = Object.fromEntries(
  ITALIAN_PAIRS.flatMap((p) => [p.a, p.b]).map((word) => [word, [italianIpa(word), italianIpa(word)]]),
)

/** The five stages of the campsite, with the sounds of Italian. */
export const ITALIAN_STAGES: Stage[] = [
  { id: 'pescaria', icon: '🎣', name: 'Pescaria', about: 'Os 5 sons que mais entregam um brasileiro: as letras dobradas de gatto, nonno e rosso, o r de Roma e o z de grazie.', soundIds: ['tt', 'nn', 'ss', 'r', 'ts'] },
  { id: 'escalada', icon: '🧗', name: 'Escalada', about: 'As sete vogais, iguais às do português. O desafio é não deixar nenhuma nasal nem apagada no fim da palavra.', soundIds: ['a', 'e-closed', 'e-open', 'i', 'o-closed', 'o-open', 'u'] },
  { id: 'trilha', icon: '🌲', name: 'Trilha na mata', about: 'Mais letras dobradas (bello, troppo, bocca, terra, faccia, oggi) e os sons rápidos de ieri e acqua.', soundIds: ['ll', 'pp', 'kk', 'rr', 'ttch', 'ddj', 'j-glide', 'w'] },
  { id: 'canoagem', icon: '🛶', name: 'Canoagem', about: 'Consoantes traiçoeiras: ciao e chiave, gelato e lago, figlio, gnocchi, e o t e o d que não chiam.', soundIds: ['tch', 'dj', 'k', 'g', 'sh', 'ly', 'ny', 'z', 'dz', 't', 'd'] },
  { id: 'fogueira', icon: '🔥', name: 'Fogueira', about: 'As consoantes que restam, quase todas iguais às do português.', soundIds: ['s', 'p', 'b', 'f', 'v', 'm', 'n', 'l'] },
]
