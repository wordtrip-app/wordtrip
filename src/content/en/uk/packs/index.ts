import type { GapSentence, Pack, Sense } from '../../../types.ts'
import { packs } from '../../packs/index.ts'
import { inBritish } from '../inBritish.ts'
import { inBritishEnglish } from '../vocabulary.ts'
import { PACK_CARDS } from './cards.ts'
import { holidays2UkPack } from './holidays2.ts'
import { politics1UkPack } from './politics1.ts'
import { school2UkPack } from './school2.ts'
import { PACK_DEFINITIONS, PACK_SENTENCES, PACK_TRANSLATIONS } from './sentences.ts'

// The shop of the 🎡 British trip: the same packs (same ids: bought in one trip, open in both). Three
// are about another country and have words of their own; in the others, only the words, the prices
// and the places change.

const OWN_PACKS = Object.fromEntries([school2UkPack, holidays2UkPack, politics1UkPack].map((p) => [p.id, p]))

/** What the pack says about itself, where the American one speaks of the USA or lists its words. */
const ABOUT: Record<string, Partial<Pick<Pack, 'about' | 'subtitle'>>> = {
  'en:pack:business-1': { about: 'A vida no banco britânico: conta-corrente e poupança, caixa eletrônico, juros, parcelas, fatura, score de crédito, transferência e a mesada das crianças.' },
  'en:pack:grocery-3': { about: 'Da lista de compras até o caixa: embalagens e medidas (dozen, litre, pound), cupons, promoções e o "leve dois, pague um".' },
  'en:pack:street-1': { about: 'O inglês que se fala na rua: gonna, wanna, gotta, dunno, innit, mate, bloke, quid e as gírias que todo mundo entende.' },
  'en:pack:food-weather-1': { about: 'Expressões do dia a dia feitas de comida e de tempo: piece of cake, couch potato, bring home the bacon, sour grapes, in a pickle, a breeze, when it rains it pours e fair-weather friend.' },
  'en:pack:nightlife-1': { about: 'Para sair à noite: pub, happy hour, conta do bar, última rodada, chope, drinque sem álcool, entrada, traje, pista de dança, área VIP, motorista da rodada e ressaca.' },
}

/** Words that only the shop packs use, on top of the ones of the route (vocabulary.ts). */
const PACK_WORDS: [RegExp, string][] = [
  [/\bdollars\b/g, 'pounds'], [/\bcar store\b/g, 'car showroom'], [/(?<!\b(to|app|department) )\b([Ss])tore(s?)\b/g, '$2hop$3'], [/\bcart\b/g, 'trolley'],
  [/\bby mail\b/g, 'by post'], [/\blong line at\b/g, 'long queue at'], [/\brent an ____/g, 'hire an ____'], [/\bin college\b/g, 'at university'], [/\bbathroom stops\b/g, 'toilet stops'], [/\bsmall bathroom on a plane\b/g, 'small toilet on a plane'],
  [/\bpants\b/g, 'trousers'], [/\bsneakers\b/g, 'trainers'], [/\bcandy\b/g, 'sweets'], [/\bdowntown\b/g, 'in the city centre'],
]
const packWords = (text: string) => inBritishEnglish(PACK_WORDS.reduce((t, [from, to]) => t.replace(from, to), text))
const inPounds = (pt: string) => pt.replace(/\bdólares\b/g, 'libras')

function tellAgain(s: Sense): Sense {
  if (s.passage) return s
  const key = s.id.replace(/^en:/, '')
  const told = PACK_SENTENCES[key]
  const example = ([text, answer, pt, tense]: (typeof PACK_SENTENCES)[string]): GapSentence => ({ text, answer, pt, ...(tense ? { tense } : {}) })
  const [definition, definitionPt] = PACK_DEFINITIONS[key] ?? [packWords(s.definition), s.definitionPt]
  return {
    ...s, definition, definitionPt, translationPt: PACK_TRANSLATIONS[key] ?? s.translationPt,
    examples: told ? [example(told)] : s.examples.map((e) => ({ ...e, text: packWords(e.text), pt: e.pt && inPounds(e.pt) })),
  }
}

export const britishPacks: Pack[] = packs.map((p) => {
  const own = OWN_PACKS[p.id]
  const pack = own ? { ...own, name: `${own.theme} · ${own.title}` } : { ...p, ...ABOUT[p.id], senses: p.senses.map((s) => PACK_CARDS[s.id] ?? tellAgain(s)) }
  return { ...pack, senses: pack.senses.map(inBritish) }
})
