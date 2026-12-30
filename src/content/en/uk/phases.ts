import type { GapSentence, Phase, Sense } from '../../types.ts'
import { TENSES } from '../examples/helpers.ts'
import { EXTRA_EXAMPLES } from '../examples/index.ts'
import { phase01 } from '../phases/01-santo-andre.ts'
import { phase02 } from '../phases/02-sao-paulo.ts'
import { phase03 } from '../phases/03-rio.ts'
import { phase04 } from '../phases/04-ouro-preto.ts'
import { phase05 } from '../phases/05-salvador.ts'
import { phase06 } from '../phases/06-lencois.ts'
import { phase07 } from '../phases/07-noronha.ts'
import { phase08 } from '../phases/08-manaus.ts'
import { phase09 } from '../phases/09-pantanal.ts'
import { phase10 } from '../phases/10-bonito.ts'
import { phase11 } from '../phases/11-balneario.ts'
import { phase12 } from '../phases/12-foz.ts'
import { phase13 } from '../phases/13-buenos-aires.ts'
import { phase14 } from '../phases/14-bariloche.ts'
import { phase15 } from '../phases/15-patagonia.ts'
import { phase16 } from '../phases/16-santiago.ts'
import { phase17 } from '../phases/17-atacama.ts'
import { phase18 } from '../phases/18-uyuni.ts'
import { phase19 } from '../phases/19-machu-picchu.ts'
import { phase20 } from '../phases/20-lima.ts'
import { phase21 } from '../phases/21-galapagos.ts'
import { phase22 } from '../phases/22-medellin.ts'
import { phase23 } from '../phases/23-cartagena.ts'
import { phase24 } from '../phases/24-panama.ts'
import { ARRIVALS } from './arrivals.ts'
import { STOPS } from './cities/index.ts'
import { inBritish } from './inBritish.ts'
import { allCities } from './journey.ts'
import { BRITISH_CARDS } from './senses.ts'
import { SENTENCES } from './sentences.ts'
import { tellStop } from './stop.ts'
import { STORIES } from './stories.ts'
import { inBritishEnglish } from './vocabulary.ts'

// The words of the 🎡 British trip. Each stop takes the whole block of words of one stop of the
// American trip, within the same leg, so the same card (same id) counts on both trips. What changes
// is the scenery (sentences*.ts), the spelling and the everyday vocabulary (vocabulary.ts), and the
// few words that are different cards (senses.ts).

/** For each stop of the A1 and A2 legs, in order, the American stop its words come from. The B1 and B2 stops say it themselves (cities/). */
const WORDS_FROM: Phase[] = [
  phase01, phase02, phase03, phase04, phase05, phase06, phase07, phase08, phase09, phase10, phase11, phase12,
  phase19, phase21, phase23, phase20, phase22, phase17, phase14, phase15, phase16, phase13, phase18, phase24,
]
/** The everyday phrases stay at the end of the A2 leg, whatever words are there. */
const PHRASES_AT: Record<number, Phase> = { 22: phase22, 23: phase23, 24: phase24 }

/** Definitions that name a place of the American trip: [English, Portuguese]. */
const DEFINITIONS: Record<string, [string, string]> = {
  'en:lemon:n:1': ['a yellow fruit with a sour taste; the small green kind is a lime', 'fruta amarela e azeda; a verde e pequena é lime'],
}

/** What only a phrase's scene says about the place (Portuguese). */
const SCENES_PT: Record<string, string> = {
  'en:phr:how-s-it-going': 'Você encontra uma amiga no bonde e cumprimenta.',
  'en:phr:how-much-is-it': 'Numa lojinha de beira de estrada, você quer saber o preço de um chapéu.',
  'en:phr:it-s-boiling': 'O sol do deserto está forte e você comenta com um amigo.',
  'en:phr:that-makes-sense': 'O guia explica como a maré funciona no porto e você entende.',
}
const PHRASE_SENTENCES: Record<string, Partial<GapSentence>> = {
  'en:phr:it-s-boiling': { text: 'Let’s stop and find some shade. It’s ____ today!', pt: 'Vamos parar e achar uma sombra. Está um calor de rachar hoje!' },
  'en:phr:that-makes-sense': { text: '“The ship waits here until the water is high.” “Oh, that ____ sense.”', pt: '“O navio espera aqui até a água subir.” “Ah, faz sentido.”' },
}

const sentencesOf = (s: Sense): GapSentence[] => {
  const retold = SENTENCES[s.id.slice(3)] ?? {}
  return [...s.examples, ...(EXTRA_EXAMPLES[s.id] ?? [])].map((sentence, i) => {
    if (!retold[i]) return { ...sentence, text: inBritishEnglish(sentence.text) }
    const [text, answer, pt, tense] = retold[i]
    return { ...sentence, text, answer, pt, ...(tense ? { tense: TENSES[tense] } : {}) }
  })
}

const word = (s: Sense): Sense => {
  if (BRITISH_CARDS[s.id]) return BRITISH_CARDS[s.id]
  const [definition, definitionPt] = DEFINITIONS[s.id] ?? [inBritishEnglish(s.definition), s.definitionPt]
  return inBritish({ ...s, definition, definitionPt, examples: sentencesOf(s) })
}

const phraseCard = (s: Sense): Sense =>
  BRITISH_CARDS[s.id] ?? inBritish({ ...s, definitionPt: SCENES_PT[s.id] ?? s.definitionPt, examples: s.examples.map((e) => ({ ...e, ...PHRASE_SENTENCES[s.id] })) })

const firstLegs: Phase[] = WORDS_FROM.map((from, i) => {
  const city = allCities[i]
  return {
    id: city.phaseId, number: i + 1, cefr: from.cefr, city: city.name, region: city.region, arrival: ARRIVALS[i],
    senses: from.senses.map(word),
    phrases: PHRASES_AT[i + 1]?.phrases?.map(phraseCard),
  }
})

const lastLegs: Phase[] = STOPS.map((stop, i) => {
  const { number, phaseId, name, region } = allCities[WORDS_FROM.length + i]
  return { id: phaseId, number, city: name, region, ...tellStop(stop, STORIES[phaseId].boss) }
})

export const phases: Phase[] = [...firstLegs, ...lastLegs]
