import type { IpaPair } from './wordIpa.ts'

// Noun plurals that break the rule and the comparative/superlative of adjectives, shown in
// "Mais sobre a palavra". Regular plurals (car → cars) show nothing; every gradable adjective
// shows its comparison, like verbs show their forms.

export type PluralKind = 'irregular' | 'ves' | 'f-s' | 'same' | 'oes' | 'o-s' | 'uncountable' | 'plural-only'

export interface NounPlural {
  kind: PluralKind
  /** The plural and its IPA [US, UK]; absent for uncountable and plural-only nouns. */
  plural?: string
  ipa?: IpaPair
}

const p = (kind: PluralKind, plural: string, us: string, uk = us): NounPlural => ({ kind, plural, ipa: [us, uk] })
const only = (kind: 'uncountable' | 'plural-only'): NounPlural => ({ kind })

export const NOUN_PLURALS: Record<string, NounPlural> = {
  // Irregular
  child: p('irregular', 'children', 'ˈtʃɪldrən'),
  man: p('irregular', 'men', 'men'),
  woman: p('irregular', 'women', 'ˈwɪmɪn'),
  person: p('irregular', 'people', 'ˈpiːpəl'),
  foot: p('irregular', 'feet', 'fiːt'),
  tooth: p('irregular', 'teeth', 'tiːθ'),
  mouse: p('irregular', 'mice', 'maɪs'),
  goose: p('irregular', 'geese', 'ɡiːs'),
  ox: p('irregular', 'oxen', 'ˈɑːksən', 'ˈɒksən'),
  // -f/-fe → -ves
  life: p('ves', 'lives', 'laɪvz'),
  wife: p('ves', 'wives', 'waɪvz'),
  knife: p('ves', 'knives', 'naɪvz'),
  leaf: p('ves', 'leaves', 'liːvz'),
  half: p('ves', 'halves', 'hævz', 'hɑːvz'),
  shelf: p('ves', 'shelves', 'ʃelvz'),
  wolf: p('ves', 'wolves', 'wʊlvz'),
  thief: p('ves', 'thieves', 'θiːvz'),
  loaf: p('ves', 'loaves', 'loʊvz', 'ləʊvz'),
  calf: p('ves', 'calves', 'kævz', 'kɑːvz'),
  scarf: p('ves', 'scarves', 'skɑːrvz', 'skɑːvz'),
  // Ends in -f but only takes -s
  chef: p('f-s', 'chefs', 'ʃefs'),
  cliff: p('f-s', 'cliffs', 'klɪfs'),
  roof: p('f-s', 'roofs', 'ruːfs'),
  chief: p('f-s', 'chiefs', 'tʃiːfs'),
  belief: p('f-s', 'beliefs', 'bɪˈliːfs'),
  // Same in singular and plural
  sheep: p('same', 'sheep', 'ʃiːp'),
  fish: p('same', 'fish', 'fɪʃ'),
  species: p('same', 'species', 'ˈspiːʃiːz'),
  deer: p('same', 'deer', 'dɪr', 'dɪə'),
  series: p('same', 'series', 'ˈsɪriːz', 'ˈsɪəriːz'),
  aircraft: p('same', 'aircraft', 'ˈerkræft', 'ˈeəkrɑːft'),
  // -o → -oes
  hero: p('oes', 'heroes', 'ˈhɪroʊz', 'ˈhɪərəʊz'),
  potato: p('oes', 'potatoes', 'pəˈteɪtoʊz', 'pəˈteɪtəʊz'),
  tomato: p('oes', 'tomatoes', 'təˈmeɪtoʊz', 'təˈmɑːtəʊz'),
  echo: p('oes', 'echoes', 'ˈekoʊz', 'ˈekəʊz'),
  volcano: p('oes', 'volcanoes', 'vɑːlˈkeɪnoʊz', 'vɒlˈkeɪnəʊz'),
  mosquito: p('oes', 'mosquitoes', 'məˈskiːtoʊz', 'məˈskiːtəʊz'),
  // -o with only -s
  photo: p('o-s', 'photos', 'ˈfoʊtoʊz', 'ˈfəʊtəʊz'),
  piano: p('o-s', 'pianos', 'piˈænoʊz', 'piˈænəʊz'),
  radio: p('o-s', 'radios', 'ˈreɪdioʊz', 'ˈreɪdiəʊz'),
  video: p('o-s', 'videos', 'ˈvɪdioʊz', 'ˈvɪdiəʊz'),
  zoo: p('o-s', 'zoos', 'zuːz'),
  // Uncountable
  information: only('uncountable'), advice: only('uncountable'), news: only('uncountable'),
  furniture: only('uncountable'), luggage: only('uncountable'), baggage: only('uncountable'),
  equipment: only('uncountable'), homework: only('uncountable'), knowledge: only('uncountable'),
  research: only('uncountable'), traffic: only('uncountable'), money: only('uncountable'),
  music: only('uncountable'), rice: only('uncountable'), evidence: only('uncountable'),
  weather: only('uncountable'), feedback: only('uncountable'), progress: only('uncountable'),
  gossip: only('uncountable'), scrutiny: only('uncountable'), kombucha: only('uncountable'),
  copper: only('uncountable'), foliage: only('uncountable'), ivy: only('uncountable'), steerage: only('uncountable'),
  oppression: only('uncountable'), ancestry: only('uncountable'), inflation: only('uncountable'),
  collateral: only('uncountable'), limelight: only('uncountable'), patina: only('uncountable'),
  confetti: only('uncountable'), revelry: only('uncountable'), glitz: only('uncountable'),
  perseverance: only('uncountable'), 'art deco': only('uncountable'),
  scenery: only('uncountable'), wildlife: only('uncountable'), garbage: only('uncountable'),
  trash: only('uncountable'), water: only('uncountable'), bread: only('uncountable'), milk: only('uncountable'),
  // Only plural
  stairs: only('plural-only'), goods: only('plural-only'), clothes: only('plural-only'), jeans: only('plural-only'),
  pants: only('plural-only'), shorts: only('plural-only'), scissors: only('plural-only'),
  sunglasses: only('plural-only'), pajamas: only('plural-only'),
}

export const PLURAL_TIPS: Record<PluralKind, string> = {
  irregular: 'Plural irregular: não segue o -s. Vale decorar.',
  ves: '-f/-fe vira -ves: knife → knives, leaf → leaves.',
  'f-s': 'Termina em -f, mas só ganha -s (não vira -ves).',
  same: 'Igual no singular e no plural: one sheep, two sheep.',
  oes: 'Termina em -o e ganha -es: potato → potatoes.',
  'o-s': 'Termina em -o, mas só ganha -s: photo → photos.',
  uncountable: '',
  'plural-only': '',
}

export const PLURAL_BADGE: Record<PluralKind, string> = {
  irregular: 'plural irregular', ves: 'plural irregular', 'f-s': 'atenção ao plural', same: 'plural igual',
  oes: 'plural com -es', 'o-s': 'atenção ao plural', uncountable: 'incontável', 'plural-only': 'só no plural',
}

/** What to say about an uncountable or plural-only noun, instead of a table. */
export function pluralNote(lemma: string, kind: PluralKind): string | undefined {
  if (kind === 'uncountable') {
    return lemma === 'news'
      ? 'Termina em -s, mas é singular e incontável: the news is good, some news.'
      : `Não tem plural: some ${lemma}, much ${lemma}, a lot of ${lemma}. Nunca “a ${lemma}” nem “${lemma}s”.`
  }
  if (kind === 'plural-only') return `Só existe no plural: the ${lemma} are…, a pair of ${lemma}.`
  return undefined
}

// ── Adjectives ──

export type ComparisonKind = 'irregular' | 'er' | 'double' | 'y' | 'e' | 'more'

export interface AdjectiveForms {
  kind: ComparisonKind
  comparative: string
  superlative: string
  ipa: { comparative: IpaPair; superlative: IpaPair }
}

const IRREGULAR: Record<string, [string, string, IpaPair, IpaPair]> = {
  good: ['better', 'best', ['ˈbetɚ', 'ˈbetə'], ['best', 'best']],
  well: ['better', 'best', ['ˈbetɚ', 'ˈbetə'], ['best', 'best']],
  bad: ['worse', 'worst', ['wɝːs', 'wɜːs'], ['wɝːst', 'wɜːst']],
  ill: ['worse', 'worst', ['wɝːs', 'wɜːs'], ['wɝːst', 'wɜːst']],
  far: ['farther', 'farthest', ['ˈfɑːrðɚ', 'ˈfɑːðə'], ['ˈfɑːrðɪst', 'ˈfɑːðɪst']],
  little: ['less', 'least', ['les', 'les'], ['liːst', 'liːst']],
  much: ['more', 'most', ['mɔːr', 'mɔː'], ['moʊst', 'məʊst']],
  many: ['more', 'most', ['mɔːr', 'mɔː'], ['moʊst', 'məʊst']],
}

/** Adjectives that are not compared (a thing is or isn't extinct, vegan, handmade…). */
const NOT_COMPARED = new Set(`
  alone animated artificial bilingual central civil colonial commercial disposable electric endangered equal
  extinct fake freezing fried frozen giant handmade illegal impossible legal miniature multicultural native
  nonviolent organic outnumbered pastel perfect protected reusable royal sacred scientific seasonal solar
  southernmost sunken turquoise underwater unique vegan vegetarian virtual dead pregnant digital daily main
  sunk wooden married single hidden haunted monthly weekly yearly same wrong sheer ready broken alive total
  foreign international official local roadside handcrafted dehydrated vertical windswept fictional homemade
  secondhand waterproof dormant snowcapped snow-covered automated invalid indigenous airborne unanimous roadless
  off-grid fatal mandatory partial premium thermal volcanic lethal nonrefundable federal compulsory optional spiral
  medieval cobbled academic offshore migratory nautical maritime paranormal supernatural divorced engaged striped
  monolingual pre-existing deep-dish long-term bankrupt unemployed vacant chronic smoked stuffed scattered faded
  layered timeless sleepless windowless motionless ancestral fortified jet-lagged irreversible disputed unresolved
  invasive soundproof coastal glacial alpine caffeinated furnished obstructed unconstitutional sovereign
  self-evident inalienable cracked bipartisan presidential classified unprecedented gated family-owned grassroots
  foreign-born multilingual penniless huddled stateless undocumented man-made landscaped overgrown sold-out
  long-running star-studded insolvent fraudulent overvalued high-stakes larger-than-life neon-lit
  round-the-clock jam-packed record-breaking hard-earned unobstructed
  binding broke lit sus bussin mid shook all-inclusive dubbed trending half-baked
`.trim().split(/\s+/).concat(['open source', 'hop-on hop-off', 'Catholic', 'Protestant', 'Jewish', 'evangelical', 'kosher', 'halal', 'secular', 'carbon neutral']))

/** Two-syllable adjectives that take -er/-est. */
const TAKES_ER = new Set(['quiet', 'clever', 'narrow', 'shallow', 'gentle', 'simple', 'humble', 'sour', 'tender'])
/** One-syllable adjectives that sound better with more/most. */
const TAKES_MORE = new Set(['real', 'fun', 'tired', 'scared', 'stressed', 'tanned', 'relaxed', 'bored', 'worn', 'chill', 'cringe', 'dope'])

const syllables = (ipa: string) => (ipa.replace(/[ˈˌː]/g, '').match(/(aɪ|aʊ|eɪ|oʊ|əʊ|ɔɪ|ɪə|eə|ʊə|[aeiouæɑɒɔəɚɝɛɪʊʌ])/g) ?? []).length
/** "tired", "bored", "scared": adjectives from a past participle take more/most ("red" doesn't count). */
const participle = (lemma: string) => lemma.length > 4 && /ed$/.test(lemma)
const isGradableWord = (lemma: string) => !/[\s-]/.test(lemma)

/** Comparative and superlative of an adjective, or undefined when it isn't compared. */
export function adjectiveForms(lemma: string, ipaUS: string, ipaUK: string): AdjectiveForms | undefined {
  const irregular = IRREGULAR[lemma]
  if (irregular) {
    const [comparative, superlative, c, s] = irregular
    return { kind: 'irregular', comparative, superlative, ipa: { comparative: c, superlative: s } }
  }
  if (NOT_COMPARED.has(lemma)) return undefined
  const short = isGradableWord(lemma) && !TAKES_MORE.has(lemma) && !participle(lemma)
    && (TAKES_ER.has(lemma) || syllables(ipaUS) === 1 || (syllables(ipaUS) === 2 && /[^aeiou]y$/.test(lemma)))
  if (!short) {
    return {
      kind: 'more', comparative: `more ${lemma}`, superlative: `most ${lemma}`,
      ipa: { comparative: [`mɔːr ${ipaUS}`, `mɔː ${ipaUK}`], superlative: [`moʊst ${ipaUS}`, `məʊst ${ipaUK}`] },
    }
  }
  let stem = lemma
  let kind: ComparisonKind = 'er'
  if (/[^aeiou]y$/.test(lemma) && (syllables(ipaUS) > 1 || lemma === 'dry')) {
    stem = lemma.slice(0, -1) + 'i'
    kind = 'y'
  } else if (/e$/.test(lemma)) {
    stem = lemma.slice(0, -1)
    kind = 'e'
  } else if (syllables(ipaUS) === 1 && /(^|[^aeiou])[aeiou][bdfgklmnprtvz]$/.test(lemma)) {
    stem = lemma + lemma.slice(-1)
    kind = 'double'
  }
  return {
    kind, comparative: `${stem}er`, superlative: `${stem}est`,
    ipa: { comparative: [withEnding(ipaUS, lemma, 'ɚ'), withEnding(ipaUK, lemma, 'ə')], superlative: [withEnding(ipaUS, lemma, 'ɪst'), withEnding(ipaUK, lemma, 'ɪst')] },
  }
}

/** Lemma IPA + an ending: syllabic -l joins the next syllable (simple → simpler), lost r and g come back. */
function withEnding(ipa: string, lemma: string, ending: string): string {
  let base = ipa.replace(/əl$/, 'l').replace(/ɚ$/, 'ər')
  if (/(ng)$/.test(lemma) && /ŋ$/.test(base) && ['young', 'long', 'strong'].includes(lemma)) base += 'ɡ'
  if (/re?$/.test(lemma) && /(ə|ɔː|ɑː|ɜː|eə|ɪə|ʊə)$/.test(base)) base += 'r'
  const out = base + ending
  return /[ˈˌ]/.test(out) ? out : `ˈ${out}`
}

export const COMPARISON_TIPS: Record<ComparisonKind, ((lemma: string) => string) | undefined> = {
  irregular: undefined,
  er: undefined,
  double: (l) => `Vogal + consoante no fim: dobra a consoante (${l} → ${l}${l.slice(-1)}er).`,
  y: (l) => `Consoante + y vira -ier/-iest (${l} → ${l.slice(0, -1)}ier).`,
  e: (l) => `Termina em -e: só + r e + st (${l} → ${l}r).`,
  more: (l) => (TAKES_MORE.has(l) || participle(l)
    ? 'Este adjetivo usa more e the most.'
    : `Adjetivo longo: more e the most (não existe “${l}er”).`),
}
