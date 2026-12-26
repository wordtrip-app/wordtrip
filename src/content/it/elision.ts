// Which words shorten or change before another, by the sound that comes next: lo → l' before a vowel,
// il → lo before s + consonant, z, gn, ps…

/** How a word starts, which is what picks its article: l'amico, lo zio, il libro. */
export type Start = 'vowel' | 'strong' | 'plain'

export function startOf(word: string): Start {
  const w = word.toLowerCase()
  // i or y + vowel is a consonant sound: lo iogurt, lo yoga.
  if (/^(?:[iy][aeou]|z|x|gn|ps|pn|s[^aeiouàèéìòù])/.test(w)) return 'strong'
  return /^h?[aeiouàèéìòù]/.test(w) ? 'vowel' : 'plain'
}

/** Each short form and the full words it stands for; ed and ad are the longer ones, before the same vowel. */
export const ELIDED: Record<string, string[]> = {
  "l'": ['lo', 'la'], "un'": ['una'], "d'": ['di'], "c'": ['ci'], "s'": ['si'], "m'": ['mi'], "t'": ['ti'], "v'": ['vi'], "dov'": ['dove'], "com'": ['come'], "cos'": ['cosa'],
  "quell'": ['quello', 'quella'], "quest'": ['questo', 'questa'], "bell'": ['bello', 'bella'], "sant'": ['santo', 'santa'], "anch'": ['anche'], "quant'": ['quanto'], "tutt'": ['tutto'],
  ed: ['e'], ad: ['a'],
}

/** The form of a word before a vowel, or undefined when it doesn't change: dove → dov', e → ed. */
export const shortForm = (word: string): string | undefined => Object.keys(ELIDED).find((short) => ELIDED[short].includes(word))

/** The articles, and the words that change like them, by the starts they accept. */
const NEEDS: [before: RegExp, starts: Start[]][] = [
  [/['’]$/, ['vowel']],
  [/(?:^|[\s«"(—-])(?:il|i|del|dei|al|ai|dal|dai|nel|nei|sul|sui|quel|quei|bel|bei)\s$/i, ['plain']],
  [/(?:^|[\s«"(—-])(?:un|buon|nessun|alcun)\s$/i, ['plain', 'vowel']],
  [/(?:^|[\s«"(—-])(?:lo|uno|dello|allo|dallo|nello|sullo|quello|nessuno)\s$/i, ['strong']],
  [/(?:^|[\s«"(—-])(?:la|una|della|alla|dalla|nella|sulla|quella|questa|bella)\s$/i, ['plain', 'strong']],
  [/(?:^|[\s«"(—-])(?:gli|degli|agli|dagli|negli|sugli|quegli|begli)\s$/i, ['strong', 'vowel']],
]

/**
 * How the answer has to start after the words before the blank, so that the wrong options don't give
 * it away: "l'____" takes a vowel, "lo ____" takes zio. Null when any word fits. Before a verb, lo,
 * la and gli are pronouns (lo vedo, la zia lo sa), so only the apostrophe counts.
 */
export function startsAfter(before: string, verb = false): Start[] | null {
  if (verb) return NEEDS[0][0].test(before) ? ['vowel'] : null
  return NEEDS.find(([re]) => re.test(before))?.[1] ?? null
}
