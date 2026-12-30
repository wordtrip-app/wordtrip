// American ↔ British spelling. The words are written once, in the American way (phases/, packs/…):
// on the 🎡 British trip they are shown in the British spelling, and typed answers pass in both
// (study/answer.ts). Only spelling lives here; words that change (lift, flat) are in uk/.

/** American → British for the words whose spelling changes with their endings: [stem, stem, endings]. */
const STEMS: [us: string, uk: string, endings: string][] = [
  ['color', 'colour', ',s,ed,ful,ing,less'], ['favor', 'favour', ',s,ite,ites,ed'], ['flavor', 'flavour', ',s,ed'], ['harbor', 'harbour', ',s'],
  ['honor', 'honour', ',s,ed,able'], ['humor', 'humour', ''], ['labor', 'labour', ''], ['neighbor', 'neighbour', ',s,hood,hoods,ing'],
  ['behavior', 'behaviour', ',s'], ['rumor', 'rumour', ',s'], ['savor', 'savour', ',s,ed,ing'], ['tumor', 'tumour', ',s'], ['vapor', 'vapour', ''],
  ['armor', 'armour', ''], ['parlor', 'parlour', ',s'],
  ['cent', 'cent', 'er|re,ers|res,ered|red'], ['theat', 'theat', 'er|re,ers|res'], ['amphitheat', 'amphitheat', 'er|re,ers|res'],
  ['kilomet', 'kilomet', 'er|re,ers|res'], ['centimet', 'centimet', 'er|re,ers|res'], ['lit', 'lit', 'er|re,ers|res'], ['fib', 'fib', 'er|re,ers|res'],
  ...['acclimat', 'apolog', 'capital', 'colon', 'critic', 'harmon', 'memor', 'mesmer', 'monet', 'monopol', 'natural', 'notar', 'organ', 'oxid', 'plagiar',
    'polar', 'priorit', 'real', 'recogn', 'revital', 'social', 'subsid', 'symbol', 'union'].map((w): [string, string, string] =>
    [`${w}iz`, `${w}is`, 'e,es,ed,ing']),
  ['organiz', 'organis', 'ation,ations,er,ers'], ['civiliz', 'civilis', 'ation,ations'],
  ...['cancel', 'chisel', 'counsel', 'marvel', 'pedal', 'refuel', 'shovel', 'snorkel', 'stencil', 'swivel', 'travel', 'unravel', 'yodel'].map((w): [string, string, string] =>
    [w, `${w}l`, 'ed,ing']),
  ['travel', 'travell', 'er,ers'], ['revel', 'revell', 'er,ers'], ['counsel', 'counsell', 'or,ors'],
  ['mold', 'mould', ',s,y,ed,ing'], ['plow', 'plough', ',s,ed,ing'], ['skeptic', 'sceptic', ',s,al'], ['jewel', 'jewell', 'er,ers'],
  ['tire', 'tyre', ',s'], ['mom', 'mum', ',s'], ['donut', 'doughnut', ',s'], ['installment', 'instalment', ',s'], ['artifact', 'artefact', ',s'],
  ['airplane', 'aeroplane', ',s'], ['snowplow', 'snowplough', ',s'], ['practic', 'practis', 'ed,ing'],
]

const WORDS: Record<string, string> = {
  gray: 'grey', distill: 'distil', distills: 'distils', cozy: 'cosy', enroll: 'enrol', aluminum: 'aluminium', anesthesia: 'anaesthesia', checkbook: 'chequebook', curb: 'kerb',
  defense: 'defence', offense: 'offence', jewelry: 'jewellery', license: 'licence', licenses: 'licences', math: 'maths', mustache: 'moustache', pajamas: 'pyjamas',
  pediatrician: 'paediatrician', sulfur: 'sulphur', toward: 'towards', meters: 'metres',
}

const TO_BRITISH: ReadonlyMap<string, string> = new Map([
  ...STEMS.flatMap(([us, uk, endings]) => endings.split(',').map((ending): [string, string] => {
    const [usEnd, ukEnd = usEnd] = ending.split('|')
    return [us + usEnd, uk + ukEnd]
  })),
  ...Object.entries(WORDS),
])

/** Accepted when typed, but too risky to change inside a sentence: they are other words too (a parking meter, a computer program). */
const TYPED_ONLY: Record<string, string> = {
  metre: 'meter', programme: 'program', programmes: 'programs', cheque: 'check', cheques: 'checks', practise: 'practice', practises: 'practices',
  draught: 'draft', catalogue: 'catalog', dialogue: 'dialog', judgement: 'judgment', ageing: 'aging',
}
const TO_AMERICAN: ReadonlyMap<string, string> = new Map([...[...TO_BRITISH].map(([us, uk]): [string, string] => [uk, us]), ...Object.entries(TYPED_ONLY)])

/** The American spelling of one lower-case word ("colour" → "color"), or the word itself. */
export const americanSpelling = (word: string): string => TO_AMERICAN.get(word) ?? word

const FROM_AMERICAN: ReadonlyMap<string, string> = new Map([...TO_AMERICAN].map(([uk, us]): [string, string] => [us, uk]))

/** A word followed by its other spelling, when it has one: to look it up wherever it was written. */
export const bothSpellings = (word: string): string[] => [word, TO_AMERICAN.get(word) ?? FROM_AMERICAN.get(word) ?? ''].filter(Boolean)

/** Words that only change in some uses, told by the words next to them. */
const IN_CONTEXT: [RegExp, string][] = [
  [/\b(an? |one |per |square |cubic |[a-z0-9]+-)meter\b/g, '$1metre'],
  [/\b(to|I|you|we|We|They|then|and) practice\b/g, '$1 practise'],
  [/\bPractice (?=every|slowly)/g, 'Practise '],
  [/\bpractices (?=the|her|his)/g, 'practises '],
  [/\b(TV|television|radio|training|exchange) program(s?)\b/g, '$1 programme$2'],
  [/\ba program on television\b/g, 'a programme on television'],
  [/\b([Dd])raft beer/g, '$1raught beer'],
  [/\bcashier([’'])s check\b/g, 'cashier$1s cheque'],
  [/\b(a small book of )checks\b/g, '$1cheques'],
]

const cased = (model: string, word: string) =>
  model === model.toUpperCase() && model.length > 1 ? word.toUpperCase() : /^[A-Z]/.test(model) ? word[0].toUpperCase() + word.slice(1) : word

/** A text in English with the British spelling. */
export function britishSpelling(text: string): string {
  const fixed = IN_CONTEXT.reduce((t, [from, to]) => t.replace(from, to), text)
  return fixed.replace(/[A-Za-z]+/g, (word) => {
    const british = TO_BRITISH.get(word.toLowerCase())
    return british ? cased(word, british) : word
  })
}
