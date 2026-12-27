import { italianIpa } from '../../content/it/ipa.ts'

// The IPA of the numbers trail in Italian. A long number is a single word made of small ones
// (duecentosettantasette), so each piece is said as it is alone and only the last keeps its stress.

/** The pieces of a number and how each one is said, longest first when one starts another. */
const PIECES: [string, string][] = [
  ['diciassette', 'ditʃasˈsɛtte'], ['diciannove', 'ditʃanˈnɔve'], ['diciotto', 'diˈtʃɔtto'], ['quattordici', 'kwatˈtorditʃi'], ['quattro', 'ˈkwattro'], ['quindici', 'ˈkwinditʃi'], ['quaranta', 'kwaˈranta'],
  ['cinquanta', 'tʃinˈkwanta'], ['cinque', 'ˈtʃinkwe'], ['sessanta', 'sesˈsanta'], ['settanta', 'setˈtanta'], ['ottanta', 'otˈtanta'], ['novanta', 'noˈvanta'], ['trenta', 'ˈtrenta'], ['tredici', 'ˈtreditʃi'],
  ['undici', 'ˈunditʃi'], ['dodici', 'ˈdoditʃi'], ['sedici', 'ˈseditʃi'], ['dieci', 'ˈdjɛtʃi'], ['venti', 'ˈventi'], ['cento', 'ˈtʃɛnto'], ['mille', 'ˈmille'], ['mila', 'ˈmila'],
  ['uno', 'ˈuno'], ['due', 'ˈdue'], ['tré', 'ˈtre'], ['tre', 'ˈtre'], ['sei', 'ˈsɛi'], ['sette', 'ˈsɛtte'], ['otto', 'ˈɔtto'], ['nove', 'ˈnɔve'],
]
/** The pieces that lose their last vowel before uno, otto and ottanta: ventuno, centottanta. */
const CUT: [string, string][] = PIECES.filter(([p]) => /(?:anta|enta|venti|cento)$/.test(p)).map(([p, ipa]) => [p.slice(0, -1), ipa.slice(0, -1)])

const unstressed = (ipa: string) => ipa.replace('ˈ', '').replace(/ɛ/g, 'e').replace(/ɔ/g, 'o')

/** ventisette → ventiˈsɛtte, or null when the word is not a number of two pieces or more. */
function compoundIpa(word: string): string | null {
  const said: string[] = []
  let rest = word === 'ventun' || /antun$|entun$/.test(word) ? `${word}o` : word
  while (rest) {
    // A cut piece only comes before a vowel: vent-uno, cent-ottanta.
    const cut = CUT.find(([p]) => rest.startsWith(p) && /^(?:uno|ott)/.test(rest.slice(p.length)))
    const piece = cut ?? PIECES.find(([p]) => rest.startsWith(p))
    if (!piece) return null
    said.push(piece[1])
    rest = rest.slice(piece[0].length)
  }
  if (said.length < 2) return null
  const last = said.pop()!
  const start = said.map(unstressed).join('')
  // vent + ˈuno → venˈtuno: the consonant left alone goes to the stressed syllable.
  const joined = /t$/.test(start) && last.startsWith('ˈ') ? `${start.slice(0, -1)}ˈt${last.slice(1)}` : start + last
  return word.endsWith('un') ? joined.slice(0, -1) : joined
}

export const numbersIpa = (text: string): string =>
  text.split(' ').map((word) => {
    // l'undici, l'otto: the article joins the number.
    const [, article = '', number] = word.match(/^(l'|dell'|nell')?(.+)$/)!
    const compound = compoundIpa(number.toLowerCase())
    return compound ? (article ? article.replace("'", '') : '') + compound : italianIpa(word)
  }).join(' ')
