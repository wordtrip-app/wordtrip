import { frenchIpa } from '../../content/fr/ipa.ts'
import type { Stage } from '../camping.ts'
import type { MinimalPair, PtMatch, Sound, SoundKind } from '../sounds.ts'

// The sounds of French compared with Brazilian Portuguese. The two transcriptions of each example
// are the accent of France and the one of Quebec, and come from the same code that writes the IPA of
// the cards. The symbols are the same in both; where the accents differ, the tip tells it.

const ex = (word: string) => ({ word, us: frenchIpa(word, 'france'), uk: frenchIpa(word, 'quebec') })

const sound = (id: string, symbol: string, kind: SoundKind, match: PtMatch, words: [string, string, string], pt: string, tip?: string): Sound => ({
  id, us: symbol, uk: symbol, kind, match, pt, examples: words.map(ex), ...(tip ? { tip } : {}),
})

export const FRENCH_SOUNDS: Sound[] = [
  // The ones that give a Brazilian away
  sound('y', 'y', 'vowel', 'new', ['rue', 'tu', 'salut'], 'É a letra u. Faça bico de "u" e, sem mexer os lábios, diga "i".',
    'Nunca é o "u" de "lua": esse, em francês, se escreve ou. Tu e tout são palavras diferentes.'),
  sound('oe-closed', 'ø', 'vowel', 'new', ['deux', 'peu', 'bleu'], 'É o eu no fim da palavra. Faça bico de "ô" e, sem mexer os lábios, diga "ê".',
    'Não é "dê" nem "dô": deux fica no meio do caminho.'),
  sound('oe-open', 'œ', 'vowel', 'new', ['sœur', 'heure', 'neuf'], 'É o eu antes de consoante que soa. Faça a boca de "ó" e diga "é".',
    'Mais aberto que o ø de deux: o queixo desce. Heure não é "ér".'),
  sound('r', 'ʁ', 'consonant', 'close', ['rouge', 'Paris', 'merci'], 'O "r" raspado no fundo da garganta, com voz: perto do "rr" de "carro" no Rio, mas mais arranhado.',
    'Vale em qualquer lugar da palavra, até no meio (Paris) e no fim (mer). Nada de "r" de "caro" nem de "r" caipira.'),
  sound('schwa', 'ə', 'vowel', 'new', ['le', 'je', 'que'], 'É o e sem acento das palavrinhas: um som curto e apagado, com a boca quase parada e os lábios um pouco para a frente.',
    'Le não é "lê" nem "li". No meio e no fim das palavras ele costuma sumir: samedi soa "sam-di".'),
  // Vowels
  sound('i', 'i', 'vowel', 'same', ['ami', 'lit', 'merci'], 'Como o "i" de "vida".', 'Antes dele, o t e o d não chiam na França: petit é "peti", não "petchi".'),
  sound('e-closed', 'e', 'vowel', 'same', ['café', 'nez', 'parler'], 'Como o "ê" de "você". Escreve-se é, ez, er.', 'O -er dos verbos soa "ê", sem r: parler é "parlê".'),
  sound('e-open', 'ɛ', 'vowel', 'same', ['mère', 'lait', 'sept'], 'Como o "é" de "pé". Escreve-se è, ê, ai, ei.', 'ai não é "ai": lait soa "lé".'),
  sound('a', 'a', 'vowel', 'same', ['chat', 'papa', 'table'], 'Como o "a" de "casa", sempre aberto.', 'Antes de m e n que soam, ele não fica nasal: banane não é "banãne".'),
  sound('o-open', 'ɔ', 'vowel', 'same', ['pomme', 'porte', 'école'], 'Como o "ó" de "pó", mais curto.', 'Aparece antes de consoante que soa: porte, école.'),
  sound('o-closed', 'o', 'vowel', 'same', ['eau', 'gâteau', 'vélo'], 'Como o "ô" de "avô". Escreve-se o, ô, au, eau.', 'eau é uma letra só para o ouvido: "ô". E vélo termina em "ô", não em "u".'),
  sound('u', 'u', 'vowel', 'same', ['vous', 'jour', 'beaucoup'], 'Como o "u" de "lua". Escreve-se sempre ou.', 'Só com ou! O u sozinho é o som de rue.'),
  // Nasal vowels and glides
  sound('an', 'ɑ̃', 'vowel', 'close', ['enfant', 'blanc', 'temps'], 'Um "ã" mais fundo, com a boca bem aberta. Escreve-se an, en, am, em.', 'Não feche a boca no fim: temps não termina em "m". E en não é "ẽ": enfant é "ãfã".'),
  sound('on', 'ɔ̃', 'vowel', 'close', ['bon', 'maison', 'nom'], 'Como o "õ" de "põe", com os lábios bem redondos e parados.', 'Não vira "ão" nem "om": bon é um som só, sem fechar a boca.'),
  sound('in', 'ɛ̃', 'vowel', 'new', ['vin', 'pain', 'demain'], 'Um "é" que sai também pelo nariz, com a boca de sorriso. Escreve-se in, ain, ein, im.', 'Não é "im": vin não é "vim". Em Paris soa quase como um "ã" sorridente.'),
  sound('un', 'œ̃', 'vowel', 'new', ['un', 'lundi', 'parfum'], 'O som de sœur, só que pelo nariz. Escreve-se un, um.', 'Em Paris quase todos dizem igual ao de vin. No Quebec, os dois são bem diferentes.'),
  sound('j-glide', 'j', 'consonant', 'close', ['fille', 'soleil', 'pied'], 'Um "i" rápido, como em "pai". Escreve-se ill, il, ou i antes de vogal.', 'ille não é "ile" nem "ilhe": fille é "fi-i". Exceções: ville, mille e tranquille têm som de l.'),
  sound('w', 'w', 'consonant', 'same', ['moi', 'voiture', 'oui'], 'O "u" rápido de "quatro". oi soa "uá".', 'oi nunca é "ôi": moi é "muá".'),
  sound('hui', 'ɥ', 'consonant', 'new', ['nuit', 'huit', 'pluie'], 'O som de rue dito bem rápido, colado na vogal: nuit.', 'Com "u" comum vira outra palavra: lui (ele) e Louis (o nome) não são iguais.'),
  // Consonants to watch
  sound('zh', 'ʒ', 'consonant', 'same', ['jour', 'rouge', 'manger'], 'Como o "j" de "janela". Escreve-se j, e g antes de e e i.', 'Sem "d" na frente: jour não é "djur".'),
  sound('sh', 'ʃ', 'consonant', 'same', ['chat', 'chose', 'acheter'], 'Como o "ch" de "chá".', 'Nunca é "tch": chat não é "tchá".'),
  sound('s', 's', 'consonant', 'close', ['sac', 'poisson', 'leçon'], 'Como o "s" de "sapo". Escreve-se s, ss, ç, e c antes de e e i.', 'No fim da palavra quase sempre é mudo: les é "lê". E nunca chia, como no sotaque carioca.'),
  sound('z', 'z', 'consonant', 'same', ['maison', 'rose', 'zéro'], 'Como o "z" de "zebra". É também o s sozinho entre vogais.', 'O s mudo de les vira "z" antes de vogal: les amis é "lezami".'),
  sound('ny', 'ɲ', 'consonant', 'same', ['montagne', 'agneau', 'champagne'], 'É a escrita gn: como o "nh" de "manhã", com a língua bem apoiada no céu da boca.', 'gn nunca é "guin": champagne é "chãpanhe".'),
  sound('l', 'l', 'consonant', 'close', ['hôtel', 'avril', 'lune'], 'Como o "l" de "lua", também no fim da palavra: a língua encosta atrás dos dentes.', 'No fim não vira "u": hôtel não é "ôtéu".'),
  sound('t', 't', 'consonant', 'close', ['thé', 'porte', 'petite'], 'Como o "t" de "tatu", com a língua nos dentes. No fim da palavra costuma ser mudo: petit.', 'Na França nunca chia. No Quebec, antes de i e u, sai "ts": tu é "tsu". Mas nunca "tch".'),
  sound('d', 'd', 'consonant', 'close', ['date', 'salade', 'madame'], 'Como o "d" de "dado".', 'Na França, dix é "dis", nunca "djis". No Quebec, antes de i e u, sai "dz".'),
  // The rest
  sound('p', 'p', 'consonant', 'same', ['pain', 'papa', 'soupe'], 'Como o "p" de "pato". No fim da palavra costuma ser mudo: beaucoup, trop.'),
  sound('b', 'b', 'consonant', 'same', ['bon', 'table', 'robe'], 'Como o "b" de "bola".'),
  sound('k', 'k', 'consonant', 'same', ['café', 'quatre', 'sac'], 'Como o "c" de "casa". Escreve-se c, qu ou k.', 'qu nunca é "ku": quatre é "katr".'),
  sound('g', 'ɡ', 'consonant', 'same', ['gare', 'gâteau', 'langue'], 'Como o "g" de "gato".', 'Antes de e e i, só com u no meio: langue, guide.'),
  sound('f', 'f', 'consonant', 'same', ['café', 'photo', 'neuf'], 'Como o "f" de "faca". Escreve-se f ou ph.'),
  sound('v', 'v', 'consonant', 'same', ['ville', 'rêve', 'avril'], 'Como o "v" de "vaca".', 'O f de neuf vira "v" em neuf heures e neuf ans.'),
  sound('m', 'm', 'consonant', 'close', ['mer', 'femme', 'pomme'], 'Como o "m" de "mão", com os lábios fechados, também no fim quando vem um e depois.', 'pomme termina fechando a boca: "póm". Já em parfum o m só avisa que a vogal é nasal.'),
  sound('n', 'n', 'consonant', 'close', ['nez', 'lune', 'bonne'], 'Como o "n" de "nada". Antes de um e final, a língua encosta de verdade: lune.', 'bon e bonne: no primeiro o n não soa; no segundo, soa.'),
  sound('x', 'ks', 'consonant', 'same', ['taxi', 'texte', 'accent'], 'Como o "x" de "táxi". É o x, e o cc antes de e e i.', 'No fim da palavra o x é mudo: deux, prix. Em examen ele soa "gz".'),
]

/** Sounds that are easy to mix up, used to build wrong options. */
export const FRENCH_CONFUSABLE: Record<string, string[]> = {
  y: ['u', 'i', 'oe-closed'], 'oe-closed': ['oe-open', 'e-closed', 'o-closed'], 'oe-open': ['oe-closed', 'e-open', 'o-open'], r: ['l', 'g'], schwa: ['e-closed', 'oe-closed'],
  i: ['y', 'e-closed'], 'e-closed': ['e-open', 'i'], 'e-open': ['e-closed', 'a'], a: ['e-open', 'o-open'], 'o-open': ['o-closed', 'a'], 'o-closed': ['o-open', 'u'], u: ['y', 'o-closed'],
  an: ['on', 'in'], on: ['an', 'un'], in: ['an', 'on', 'un'], un: ['in', 'on'], 'j-glide': ['l', 'zh'], w: ['hui', 'u'], hui: ['w', 'y'],
  zh: ['sh', 'z'], sh: ['zh', 's'], s: ['z', 'sh'], z: ['s', 'zh'], ny: ['n', 'j-glide'], l: ['r', 'j-glide'], t: ['d', 'k'], d: ['t', 'b'],
  p: ['b', 't'], b: ['p', 'v'], k: ['g', 't'], g: ['k', 'zh'], f: ['v', 's'], v: ['f', 'b'], m: ['n', 'b'], n: ['m', 'ny'], x: ['s', 'k'],
}

/** Pairs of words that differ by one sound, in both accents. */
export const FRENCH_PAIRS: MinimalPair[] = [
  { a: 'rue', b: 'roue', sounds: ['y', 'u'], ptA: 'rua', ptB: 'roda' },
  { a: 'tu', b: 'tout', sounds: ['y', 'u'], ptA: 'você', ptB: 'tudo' },
  { a: 'vu', b: 'vous', sounds: ['y', 'u'], ptA: 'visto', ptB: 'vocês, o senhor' },
  { a: 'dessus', b: 'dessous', sounds: ['y', 'u'], ptA: 'em cima', ptB: 'embaixo' },
  { a: 'pur', b: 'pour', sounds: ['y', 'u'], ptA: 'puro', ptB: 'para' },
  { a: 'vie', b: 'vue', sounds: ['i', 'y'], ptA: 'vida', ptB: 'vista' },
  { a: 'peu', b: 'pou', sounds: ['oe-closed', 'u'], ptA: 'pouco', ptB: 'piolho' },
  { a: 'deux', b: 'doux', sounds: ['oe-closed', 'u'], ptA: 'dois', ptB: 'suave' },
  { a: 'feu', b: 'fou', sounds: ['oe-closed', 'u'], ptA: 'fogo', ptB: 'louco' },
  { a: 'ceux', b: 'ces', sounds: ['oe-closed', 'e-closed'], ptA: 'aqueles', ptB: 'estes' },
  { a: 'peur', b: 'père', sounds: ['oe-open', 'e-open'], ptA: 'medo', ptB: 'pai' },
  { a: 'heure', b: 'air', sounds: ['oe-open', 'e-open'], ptA: 'hora', ptB: 'ar' },
  { a: 'jeune', b: 'jaune', sounds: ['oe-open', 'o-closed'], ptA: 'jovem', ptB: 'amarelo' },
  { a: 'cœur', b: 'corps', sounds: ['oe-open', 'o-open'], ptA: 'coração', ptB: 'corpo' },
  { a: 'le', b: 'les', sounds: ['schwa', 'e-closed'], ptA: 'o', ptB: 'os, as' },
  { a: 'je', b: 'jeu', sounds: ['schwa', 'oe-closed'], ptA: 'eu', ptB: 'jogo' },
  { a: 'les', b: 'lait', sounds: ['e-closed', 'e-open'], ptA: 'os, as', ptB: 'leite' },
  { a: 'pomme', b: 'paume', sounds: ['o-open', 'o-closed'], ptA: 'maçã', ptB: 'palma da mão' },
  { a: 'vin', b: 'vent', sounds: ['in', 'an'], ptA: 'vinho', ptB: 'vento' },
  { a: 'bain', b: 'banc', sounds: ['in', 'an'], ptA: 'banho', ptB: 'banco de praça' },
  { a: 'vent', b: 'vont', sounds: ['an', 'on'], ptA: 'vento', ptB: 'vão' },
  { a: 'sang', b: 'son', sounds: ['an', 'on'], ptA: 'sangue', ptB: 'som' },
  { a: 'lent', b: 'long', sounds: ['an', 'on'], ptA: 'lento', ptB: 'longo' },
  { a: 'pain', b: 'pont', sounds: ['in', 'on'], ptA: 'pão', ptB: 'ponte' },
  { a: 'beau', b: 'bon', sounds: ['o-closed', 'on'], ptA: 'bonito', ptB: 'bom' },
  { a: 'bas', b: 'banc', sounds: ['a', 'an'], ptA: 'baixo', ptB: 'banco de praça' },
  { a: 'paix', b: 'pain', sounds: ['e-open', 'in'], ptA: 'paz', ptB: 'pão' },
  { a: 'lui', b: 'Louis', sounds: ['hui', 'w'], ptA: 'ele', ptB: 'Luís' },
  { a: 'file', b: 'fille', sounds: ['l', 'j-glide'], ptA: 'fila', ptB: 'menina, filha' },
  { a: 'poisson', b: 'poison', sounds: ['s', 'z'], ptA: 'peixe', ptB: 'veneno' },
  { a: 'dessert', b: 'désert', sounds: ['s', 'z'], ptA: 'sobremesa', ptB: 'deserto' },
  { a: 'coussin', b: 'cousin', sounds: ['s', 'z'], ptA: 'almofada', ptB: 'primo' },
  { a: 'chou', b: 'joue', sounds: ['sh', 'zh'], ptA: 'repolho', ptB: 'bochecha' },
  { a: 'bouche', b: 'bouge', sounds: ['sh', 'zh'], ptA: 'boca', ptB: 'mexe' },
  { a: 'chaud', b: 'seau', sounds: ['sh', 's'], ptA: 'quente', ptB: 'balde' },
  { a: 'roi', b: 'loi', sounds: ['r', 'l'], ptA: 'rei', ptB: 'lei' },
  { a: 'rire', b: 'lire', sounds: ['r', 'l'], ptA: 'rir', ptB: 'ler' },
  { a: 'agneau', b: 'anneau', sounds: ['ny', 'n'], ptA: 'cordeiro', ptB: 'anel' },
  { a: 'doigt', b: 'toit', sounds: ['d', 't'], ptA: 'dedo', ptB: 'telhado' },
  { a: 'bain', b: 'pain', sounds: ['b', 'p'], ptA: 'banho', ptB: 'pão' },
  { a: 'gare', b: 'car', sounds: ['g', 'k'], ptA: 'estação', ptB: 'ônibus de viagem' },
  { a: 'vin', b: 'fin', sounds: ['v', 'f'], ptA: 'vinho', ptB: 'fim' },
  { a: 'mot', b: 'nos', sounds: ['m', 'n'], ptA: 'palavra', ptB: 'nossos' },
]

/** Transcriptions of the words of the pairs: [France, Quebec]. */
export const FRENCH_PAIR_IPA: Record<string, [string, string]> = Object.fromEntries(
  FRENCH_PAIRS.flatMap((p) => [p.a, p.b]).map((word) => [word, [frenchIpa(word, 'france'), frenchIpa(word, 'quebec')]]),
)

/** The five stages of the campsite, with the sounds of French. */
export const FRENCH_STAGES: Stage[] = [
  { id: 'pescaria', icon: '🎣', name: 'Pescaria', about: 'Os 5 sons que mais entregam um brasileiro: o u de rue, os dois sons de eu, o r da garganta e o e apagado de le.', soundIds: ['y', 'oe-closed', 'oe-open', 'r', 'schwa'] },
  { id: 'escalada', icon: '🧗', name: 'Escalada', about: 'As vogais que você já tem em português. O desafio aqui é a escrita: eau, ai, ou.', soundIds: ['i', 'e-closed', 'e-open', 'a', 'o-open', 'o-closed', 'u'] },
  { id: 'trilha', icon: '🌲', name: 'Trilha na mata', about: 'As vogais que saem pelo nariz (vin, vent, vont) e os sons rápidos de fille, moi e nuit.', soundIds: ['an', 'on', 'in', 'un', 'j-glide', 'w', 'hui'] },
  { id: 'canoagem', icon: '🛶', name: 'Canoagem', about: 'Consoantes traiçoeiras: poisson e poison, chat sem "tch", o l do fim, o t e o d que não chiam.', soundIds: ['zh', 'sh', 's', 'z', 'ny', 'l', 't', 'd'] },
  { id: 'fogueira', icon: '🔥', name: 'Fogueira', about: 'As consoantes que restam, quase todas iguais às do português.', soundIds: ['p', 'b', 'k', 'g', 'f', 'v', 'm', 'n', 'x'] },
]
