import { spanishIpa } from '../../content/es/ipa.ts'
import type { Stage } from '../camping.ts'
import type { MinimalPair, PtMatch, Sound, SoundKind } from '../sounds.ts'

// The sounds of Spanish compared with Brazilian Portuguese. The two symbols of each sound are the
// Latin American accent and the one of Spain (they only differ in z and soft c), and the
// transcriptions come from the rules that write the IPA of the cards.

const ex = (word: string) => ({ word, us: spanishIpa(word, 'latin'), uk: spanishIpa(word, 'spain') })

const sound = (id: string, symbol: string | [string, string], kind: SoundKind, match: PtMatch, words: [string, string, string], pt: string, tip?: string): Sound => ({
  id, us: typeof symbol === 'string' ? symbol : symbol[0], uk: typeof symbol === 'string' ? symbol : symbol[1], kind, match, pt, examples: words.map(ex), ...(tip ? { tip } : {}),
})

export const SPANISH_SOUNDS: Sound[] = [
  // The ones that give a Brazilian away
  sound('rr', 'r', 'consonant', 'new', ['perro', 'rojo', 'arroz'], 'A ponta da língua treme várias vezes atrás dos dentes, como o "rr" de locutor antigo de rádio. É o som de rr no meio da palavra e de r no começo.',
    'Nada do "r" de garganta de "rato": rojo não é "rôrro". Treine com "trrr", como quem imita um telefone.'),
  sound('r', 'ɾ', 'consonant', 'same', ['pero', 'cara', 'comer'], 'O "r" de "caro": um toque rápido da língua.',
    'No fim da palavra continua sendo um toque da língua: comer não termina com som de "h" nem com "r" caipira. E nunca some: diga o r de hablar.'),
  sound('j', 'x', 'consonant', 'close', ['rojo', 'gente', 'jamón'], 'É a letra j e o g antes de e e i. Parecido com o "r" de "rato", mas mais raspado, no fundo da garganta.',
    'jamón não é "jamón" com o j de "já": é quase "ramôn". Na América Central e no Caribe é só um sopro leve.'),
  sound('z', ['s', 'θ'], 'consonant', 'close', ['zapato', 'cine', 'diez'], 'É a letra z e o c antes de e e i. Na América Latina soa como o "s" de "sapo". Na Espanha, a ponta da língua fica entre os dentes, soltando ar sem voz.',
    'Nunca faça o "z" de "zebra": em espanhol ele não existe. Zapato começa como "sapato".'),
  sound('ll', 'ʝ', 'consonant', 'close', ['calle', 'yo', 'hielo'], 'É a escrita ll, e o y antes de vogal. Um "i" bem forte, com a língua quase encostando no céu da boca: em muitos lugares parece o "dj" de "dia".',
    'Não é "lh": calle não é "calhe". Na Argentina e no Uruguai soa como o "ch" de "chá": "cáche".'),
  // Pure vowels
  sound('a', 'a', 'vowel', 'same', ['casa', 'mano', 'gracias'], 'Como o "a" de "casa", sempre aberto, até antes de m e n.',
    'mano não é "mãno": em espanhol as vogais não ficam nasais.'),
  sound('e', 'e', 'vowel', 'close', ['leche', 'mesa', 'verde'], 'Um som só, entre o "ê" e o "é". No fim da palavra continua "e".', 'leche não termina em "i": é "létche", não "létchi".'),
  sound('i', 'i', 'vowel', 'same', ['vida', 'isla', 'sí'], 'Como o "i" de "vida".', 'Antes de t e d, não chia: tío é "tío", não "tchío".'),
  sound('o', 'o', 'vowel', 'close', ['todo', 'ocho', 'sol'], 'Um som só, entre o "ô" e o "ó". No fim da palavra continua "o".', 'todo não termina em "u": é "tôdo", não "tôdu".'),
  sound('u', 'u', 'vowel', 'same', ['luna', 'azul', 'mucho'], 'Como o "u" de "lua".', 'Em que, qui, gue e gui o u não se pronuncia: queso, guitarra.'),
  // Diphthongs
  sound('ie', 'je', 'diphthong', 'close', ['tierra', 'siete', 'bien'], 'Um "i" rápido colado no "e", numa sílaba só, como em "série" dito depressa.', 'Muitos "é" do português viram ie: terra → tierra, sete → siete, dez → diez.'),
  sound('ue', 'we', 'diphthong', 'close', ['puerta', 'bueno', 'huevo'], 'Um "u" rápido colado no "e", como em "aguentar".', 'Muitos "ó" do português viram ue: porta → puerta, ovo → huevo, sorte → suerte.'),
  sound('ia', 'ja', 'diphthong', 'same', ['viaje', 'gracias', 'familia'], 'Um "i" rápido colado no "a", como em "Itália".'),
  sound('ua', 'wa', 'diphthong', 'same', ['agua', 'cuatro', 'cuando'], 'Um "u" rápido colado no "a", como em "quatro".'),
  sound('io', 'jo', 'diphthong', 'close', ['canción', 'adiós', 'radio'], 'Um "i" rápido colado no "o", como em "piolho" dito depressa.', 'É o final de canción, estación, avión: nada de "ão".'),
  sound('ai', 'ai̯', 'diphthong', 'same', ['aire', 'bailar', 'hay'], 'Como o "ai" de "pai".'),
  sound('ei', 'ei̯', 'diphthong', 'same', ['seis', 'rey', 'peine'], 'Como o "ei" de "lei", com o "i" bem claro.', 'Não engula o "i", como em "pêxe": seis tem que soar "sêis".'),
  sound('oi', 'oi̯', 'diphthong', 'same', ['hoy', 'soy', 'oigo'], 'Como o "oi" de "oito".'),
  sound('au', 'au̯', 'diphthong', 'same', ['autobús', 'causa', 'pausa'], 'Como o "au" de "mau".'),
  sound('eu', 'eu̯', 'diphthong', 'same', ['Europa', 'deuda', 'euro'], 'Como o "eu" de "meu".'),
  // Consonants to watch
  sound('b', 'b', 'consonant', 'close', ['vaca', 'beber', 'vino'], 'b e v têm um som só: o de "bola". Entre vogais, sai mais suave, com os lábios quase sem encostar.', 'O "v" de "vaca" em português não existe em espanhol: vino soa "bíno".'),
  sound('d', 'd', 'consonant', 'close', ['día', 'nada', 'ciudad'], 'No começo, como o "d" de "dado". Entre vogais e no fim, bem suave, com a língua tocando os dentes.', 'día nunca chia: é "día", não "djía".'),
  sound('g', 'ɡ', 'consonant', 'same', ['gato', 'agua', 'guerra'], 'Como o "g" de "gato". Entre vogais sai mais suave.', 'Antes de e e i, só com u no meio: guerra, guitarra.'),
  sound('ch', 'tʃ', 'consonant', 'same', ['noche', 'mucho', 'chico'], 'Como o "tch" de "tchau".', 'ch nunca é o de "chá": noche é "nótche".'),
  sound('ny', 'ɲ', 'consonant', 'same', ['año', 'mañana', 'niño'], 'É a letra ñ: como o "nh" de "manhã", com a língua bem apoiada no céu da boca.', 'Sem o til a palavra muda: ano não é "ano"!'),
  sound('l', 'l', 'consonant', 'close', ['sol', 'hotel', 'leche'], 'Como o "l" de "lua", também no fim da palavra: a língua encosta atrás dos dentes.', 'No fim não vira "u": sol não é "sou", hotel não é "hotéu".'),
  sound('s', 's', 'consonant', 'close', ['casa', 'rosa', 'mismo'], 'Sempre como o "s" de "sapo", também entre vogais.', 'casa não tem som de "z": é "cassa". Também não chia no fim, como no sotaque carioca.'),
  // The rest
  sound('p', 'p', 'consonant', 'same', ['pan', 'papel', 'copa'], 'Como o "p" de "pato".'),
  sound('t', 't', 'consonant', 'close', ['tío', 'gente', 'tinto'], 'Como o "t" de "tatu", com a língua encostando nos dentes.', 'Antes de i não vira "tch": tinto é "tínto".'),
  sound('k', 'k', 'consonant', 'same', ['queso', 'casa', 'kilo'], 'Como o "c" de "casa". Escreve-se c, qu ou k.', 'queso é "késso": o u não se ouve.'),
  sound('f', 'f', 'consonant', 'same', ['fuego', 'café', 'foto'], 'Como o "f" de "faca". Muitos "f" do português viraram h mudo: fazer → hacer, folha → hoja.'),
  sound('m', 'm', 'consonant', 'same', ['mesa', 'cama', 'mano'], 'Como o "m" de "mão", com os lábios fechados.', 'Em espanhol quase nenhuma palavra termina em m: bem → bien, com → con.'),
  sound('n', 'n', 'consonant', 'close', ['pan', 'joven', 'avión'], 'Como o "n" de "nada". No fim da palavra a língua encosta atrás dos dentes.', 'pan não é "pã": pronuncie o n até o fim.'),
  sound('x', 'ks', 'consonant', 'same', ['taxi', 'examen', 'éxito'], 'A letra x entre vogais: como o "x" de "táxi".', 'Nunca é "z" nem "ch": examen é "eksámen". Exceção: México soa "Méjico", com som de j.'),
]

/** Sounds that are easy to mix up, used to build wrong options. */
export const SPANISH_CONFUSABLE: Record<string, string[]> = {
  rr: ['r', 'j'], r: ['rr', 'd'], j: ['rr', 'g'], z: ['ch', 's', 'x'], ll: ['l', 'ny'], a: ['e', 'o'], e: ['i', 'a'], i: ['e', 'u'], o: ['u', 'a'], u: ['o', 'i'],
  ie: ['ei', 'ia'], ue: ['eu', 'ua'], ia: ['ai', 'ie'], ua: ['au', 'ue'], io: ['oi', 'ia'], ai: ['ei', 'ia'], ei: ['ai', 'ie'], oi: ['ai', 'io'], au: ['eu', 'ua'], eu: ['au', 'ue'],
  b: ['p', 'f'], d: ['r', 't'], g: ['k', 'j'], ch: ['ll', 'k'], ny: ['n', 'll'], l: ['ll', 'r'], s: ['x', 'ch'], p: ['b', 't'], t: ['d', 'ch'], k: ['g', 'x'],
  f: ['p', 'b'], m: ['n', 'ny'], n: ['ny', 'm'], x: ['s', 'k'],
}

/** Pairs of words that differ by one sound, in both accents. */
export const SPANISH_PAIRS: MinimalPair[] = [
  { a: 'pero', b: 'perro', sounds: ['r', 'rr'], ptA: 'mas', ptB: 'cachorro' },
  { a: 'caro', b: 'carro', sounds: ['r', 'rr'], ptA: 'caro', ptB: 'carro' },
  { a: 'cero', b: 'cerro', sounds: ['r', 'rr'], ptA: 'zero', ptB: 'morro' },
  { a: 'ahora', b: 'ahorra', sounds: ['r', 'rr'], ptA: 'agora', ptB: 'economiza' },
  { a: 'coro', b: 'corro', sounds: ['r', 'rr'], ptA: 'coro', ptB: 'corro' },
  { a: 'una', b: 'uña', sounds: ['n', 'ny'], ptA: 'uma', ptB: 'unha' },
  { a: 'cana', b: 'caña', sounds: ['n', 'ny'], ptA: 'cabelo branco', ptB: 'cana' },
  { a: 'pena', b: 'peña', sounds: ['n', 'ny'], ptA: 'pena', ptB: 'rocha' },
  { a: 'cama', b: 'cana', sounds: ['m', 'n'], ptA: 'cama', ptB: 'cabelo branco' },
  { a: 'mesa', b: 'misa', sounds: ['e', 'i'], ptA: 'mesa', ptB: 'missa' },
  { a: 'peso', b: 'piso', sounds: ['e', 'i'], ptA: 'peso', ptB: 'andar, chão' },
  { a: 'pasa', b: 'pesa', sounds: ['a', 'e'], ptA: 'passa', ptB: 'pesa' },
  { a: 'copa', b: 'capa', sounds: ['o', 'a'], ptA: 'taça', ptB: 'capa' },
  { a: 'moro', b: 'muro', sounds: ['o', 'u'], ptA: 'mouro', ptB: 'muro' },
  { a: 'nieve', b: 'nueve', sounds: ['ie', 'ue'], ptA: 'neve', ptB: 'nove' },
  { a: 'cerda', b: 'cuerda', sounds: ['e', 'ue'], ptA: 'porca', ptB: 'corda' },
  { a: 'vente', b: 'veinte', sounds: ['e', 'ei'], ptA: 'vem cá (você)', ptB: 'vinte' },
  { a: 'pene', b: 'peine', sounds: ['e', 'ei'], ptA: 'pênis', ptB: 'pente' },
  { a: 'tenda', b: 'tienda', sounds: ['e', 'ie'], ptA: 'barraca grande', ptB: 'loja' },
  { a: 'ala', b: 'aula', sounds: ['a', 'au'], ptA: 'asa', ptB: 'sala de aula' },
  { a: 'casa', b: 'causa', sounds: ['a', 'au'], ptA: 'casa', ptB: 'causa' },
  { a: 'peso', b: 'beso', sounds: ['p', 'b'], ptA: 'peso', ptB: 'beijo' },
  { a: 'pan', b: 'van', sounds: ['p', 'b'], ptA: 'pão', ptB: 'vão' },
  { a: 'todo', b: 'toro', sounds: ['d', 'r'], ptA: 'tudo', ptB: 'touro' },
  { a: 'cada', b: 'cara', sounds: ['d', 'r'], ptA: 'cada', ptB: 'rosto' },
  { a: 'pelo', b: 'pero', sounds: ['l', 'r'], ptA: 'cabelo', ptB: 'mas' },
  { a: 'ocho', b: 'ojo', sounds: ['ch', 'j'], ptA: 'oito', ptB: 'olho' },
  { a: 'polo', b: 'pollo', sounds: ['l', 'll'], ptA: 'polo', ptB: 'frango' },
  { a: 'gato', b: 'gallo', sounds: ['t', 'll'], ptA: 'gato', ptB: 'galo' },
  { a: 'caja', b: 'casa', sounds: ['j', 's'], ptA: 'caixa', ptB: 'casa' },
  { a: 'hijo', b: 'higo', sounds: ['j', 'g'], ptA: 'filho', ptB: 'figo' },
  { a: 'pozo', b: 'poco', sounds: ['z', 'k'], ptA: 'poço', ptB: 'pouco' },
  { a: 'taza', b: 'tapa', sounds: ['z', 'p'], ptA: 'xícara', ptB: 'tampa' },
  { a: 'dos', b: 'tos', sounds: ['d', 't'], ptA: 'dois', ptB: 'tosse' },
  { a: 'gasa', b: 'casa', sounds: ['g', 'k'], ptA: 'gaze', ptB: 'casa' },
  { a: 'foca', b: 'boca', sounds: ['f', 'b'], ptA: 'foca', ptB: 'boca' },
]

/** Transcriptions of the words of the pairs: [Latin America, Spain]. */
export const SPANISH_PAIR_IPA: Record<string, [string, string]> = Object.fromEntries(
  SPANISH_PAIRS.flatMap((p) => [p.a, p.b]).map((word) => [word, [spanishIpa(word, 'latin'), spanishIpa(word, 'spain')]]),
)

/** The five stages of the campsite, with the sounds of Spanish. */
export const SPANISH_STAGES: Stage[] = [
  { id: 'pescaria', icon: '🎣', name: 'Pescaria', about: 'Os 5 sons que mais entregam um brasileiro: o rr que treme, o r de um toque, o j raspado, o z e o ll.', soundIds: ['rr', 'r', 'j', 'z', 'll'] },
  { id: 'escalada', icon: '🧗', name: 'Escalada', about: 'As cinco vogais: só cinco, sempre claras. Nunca nasais, e o "e" e o "o" do fim não viram "i" nem "u".', soundIds: ['a', 'e', 'i', 'o', 'u'] },
  { id: 'trilha', icon: '🌲', name: 'Trilha na mata', about: 'Os ditongos: tierra, puerta, canción. Muitas palavras são as do português com um ditongo no meio.', soundIds: ['ie', 'ue', 'ia', 'ua', 'io', 'ai', 'ei', 'oi', 'au', 'eu'] },
  { id: 'canoagem', icon: '🛶', name: 'Canoagem', about: 'Consoantes traiçoeiras: b e v iguais, o d que não chia, o s que nunca é "z", o ñ e o l do fim.', soundIds: ['b', 'd', 'g', 'ch', 'ny', 'l', 's'] },
  { id: 'fogueira', icon: '🔥', name: 'Fogueira', about: 'As consoantes que restam, quase todas iguais às do português.', soundIds: ['p', 't', 'k', 'f', 'm', 'n', 'x'] },
]
