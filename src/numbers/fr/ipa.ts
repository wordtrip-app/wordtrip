import { elides } from '../../content/fr/elision.ts'
import { frenchIpa, type FrenchAccent } from '../../content/fr/ipa.ts'

// The IPA of numbers inside a sentence. French number words change with what comes next: six is
// /sis/ alone, /si/ in "six mois" and /siz/ in "six heures"; the t of vingt sounds in vingt-deux and
// in "vingt ans", but not in vingt alone nor in quatre-vingt-deux.

/** Words that don't belong to the noun counted: the number before them sounds as if it were alone. */
const PAUSE = new Set(['et', 'plus', 'moins', 'fois', 'divisé', 'égale', 'virgule', 'sur', 'à', 'au', 'est', 'point', 'font', 'ou', 'avant', 'après', 'zéro', 'janvier', 'jusque'])
const UNITS = new Set(['un', 'une', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'])

interface Said { ipa: string; link?: string }

/** One number word before the next word (undefined at the end), after the one before it. */
function numberWord(word: string, next: string | undefined, previous: string | undefined, hyphen: boolean): Said | undefined {
  const alone = !next || PAUSE.has(next)
  const vowel = !alone && elides(next)
  switch (word) {
    case 'six': case 'dix': {
      const start = word === 'six' ? 'si' : 'di'
      if (word === 'dix' && hyphen && next && /^(?:sept|huit|neuf)$/.test(next)) return { ipa: next === 'sept' ? 'dis' : 'diz' }
      return alone ? { ipa: `${start}s` } : vowel ? { ipa: start, link: 'z' } : { ipa: start }
    }
    case 'huit': return { ipa: alone || vowel ? 'ɥit' : 'ɥi' }
    case 'neuf': return next && /^(?:heures?|ans?)$/.test(next) ? { ipa: 'nœ', link: 'v' } : { ipa: 'nœf' }
    case 'vingt': case 'vingts': {
      if (previous === 'quatre') return vowel ? { ipa: 'vɛ̃', link: word === 'vingts' ? 'z' : 't' } : { ipa: 'vɛ̃' }
      if (next === 'et') return { ipa: 'vɛ̃', link: 't' }
      return hyphen && next && UNITS.has(next) ? { ipa: 'vɛ̃t' } : vowel ? { ipa: 'vɛ̃', link: 't' } : { ipa: 'vɛ̃' }
    }
    case 'cent': return vowel && !UNITS.has(next) ? { ipa: 'sɑ̃', link: 't' } : { ipa: 'sɑ̃' }
    case 'cents': return vowel && !UNITS.has(next) ? { ipa: 'sɑ̃', link: 'z' } : { ipa: 'sɑ̃' }
    case 'un': return vowel && !UNITS.has(next) ? { ipa: 'œ̃', link: 'n' } : { ipa: 'œ̃' }
    case 'deux': case 'trois': return { ipa: word === 'deux' ? 'dø' : 'tʁwa', ...(vowel ? { link: 'z' } : {}) }
    case 'quatre': return { ipa: next?.startsWith('vingt') ? 'katʁə' : 'katʁ' }
    case 'plus': return { ipa: 'plys' }
    default: return undefined
  }
}

/** The IPA of a text with numbers in it: "dix-huit heures" → dizɥit‿œʁ. */
export function numbersIpa(text: string, accent: FrenchAccent): string {
  const words = text.toLowerCase().replace(/[?!.;:()«»…]/g, ' ').split(/\s+/).filter(Boolean)
    .flatMap((w) => (/^(?:quatre-vingt|soixante-|dix-|(?:vingt|trente|quarante|cinquante)-)/.test(w) ? w.split('-').map((p, i, all) => ({ w: p, hyphen: i < all.length - 1 })) : [{ w, hyphen: false }]))
  let out = ''
  words.forEach(({ w, hyphen }, i) => {
    const next = words[i + 1]?.w
    const said = numberWord(w, next, words[i - 1]?.w, hyphen)
    if (said) out += said.ipa + (said.link ? `${said.link}‿` : hyphen || !next ? '' : ' ')
    else if (hyphen || !next) out += frenchIpa(w, accent)
    // Two words at a time, so that the other liaisons (les, des, dans) still show.
    else {
      const pair = frenchIpa(`${w} ${next}`, accent)
      out += pair.includes('‿') ? `${pair.split('‿')[0]}‿` : `${frenchIpa(w, accent)} `
    }
  })
  return out.trim()
}
