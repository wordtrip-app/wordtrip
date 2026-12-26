// Which words lose their last vowel before another (je → j', le → l'), and which words cause it.

/** Words that start with an h that blocks the elision: le héros, la honte. Forms and derivatives count (hautes, hauteur). */
const H_ASPIRE = /^(?:hache|hachis|haie|haillon|haine|haïr|hais|hait|haï|hall|halte|hamac|hamburger|hameau|hameçon|hamster|hanche|hand|handicap|hangar|hanneton|hanter|hantise|happer|harceler|harcèlement|hardi|harem|hareng|hargne|haricot|harnais|harpe|harpon|hasard|hâte|hâtif|hausse|haut|havre|hennir|héraut|hérisson|hernie|héron|héros|herse|hêtre|heurt|hibou|hic|hideux|hiérarchie|hiéroglyphe|hippie|hisser|hobby|hocher|hochet|hockey|holding|hold-up|hollandais|hollande|homard|hongrie|hongrois|honte|honteu|hoquet|horde|hors|hotte|houille|houle|housse|houx|huée|huguenot|huit|hurl|hutte|hublot)/
/** Vowels at the start that don't elide either: le onze, le oui, le yaourt. */
const NO_ELISION = /^(?:onze|onzième|oui|ouistiti|un$|y[aeo])/

/** Whether the word before this one is shortened (l'ami, j'habite), or is not (le héros, le yaourt). */
export function elides(word: string): boolean {
  const w = word.toLowerCase()
  if (w === 'yeux') return true
  if (NO_ELISION.test(w) && w !== 'un') return false
  if (w.startsWith('h')) return !H_ASPIRE.test(w)
  return /^[aeiouyàâäéèêëîïôöùûüœæ]/.test(w)
}

/** Each short form and the full words it stands for. */
export const ELIDED: Record<string, string[]> = {
  "j'": ['je'], "m'": ['me', 'moi'], "t'": ['te', 'toi'], "s'": ['se', 'si'], "n'": ['ne'], "l'": ['le', 'la'], "d'": ['de'], "c'": ['ce'],
  "qu'": ['que'], "jusqu'": ['jusque'], "lorsqu'": ['lorsque'], "puisqu'": ['puisque'], "parce qu'": ['parce que'], "quelqu'": ['quelque'],
}

/** The short form of a word, or undefined when it never shortens: je → j'. */
export const shortForm = (word: string): string | undefined =>
  Object.keys(ELIDED).find((short) => ELIDED[short][0] === word || (short === "l'" && word === 'la'))

/** Words that change before a vowel: after one of them, the first letter of the blank is given away. */
const ELIDABLE = /(?:^|[\s'(«"—-])(?:je|me|te|se|ne|le|la|de|ce|que|jusque|lorsque|puisque|parce que|ma|ta|sa|cet|bel|nouvel|vieil|au|du|beau|nouveau|vieux)\s$/i

/**
 * What the words before a blank say about the start of the answer: 'vowel' ("l'____"),
 * 'consonant' ("la ____") or null when any word fits ("un ____").
 */
export function startAfter(before: string): 'vowel' | 'consonant' | null {
  if (/['’]$/.test(before) || /(?:^|\s)(?:cet|bel|nouvel|vieil)\s$/i.test(before)) return 'vowel'
  return ELIDABLE.test(before) ? 'consonant' : null
}
