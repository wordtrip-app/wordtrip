import type { CourseContent } from '../../course.ts'
import type { Explanation, GapSentence } from '../../types.ts'
import { britishSpelling } from '../britishSpelling.ts'
import { why } from '../explanations/helpers.ts'
import { EXPLANATIONS } from '../explanations/index.ts'
import { wildcards } from '../wildcards/index.ts'
import { explainInBritish, inBritish } from './inBritish.ts'
import { allCities } from './journey.ts'
import { PACK_EXPLANATIONS } from './packs/explanations.ts'
import { britishPacks } from './packs/index.ts'
import { phases } from './phases.ts'
import { inBritishEnglish } from './vocabulary.ts'

// What the 🎡 British trip shows: its own route and shop, and the trails and the Explicações of the
// English course in the British spelling.

/** The Explicações that compare the two spellings: the British one comes first here. */
const SPELLING_NOTES: Record<string, Explanation> = {
  'en:color:n:1': why('Reino Unido: **colour**. EUA: **color**. O som é o mesmo: "câ-ler".'),
  'en:colorful:adj:1': why('O final tem um **l** só: colourful. EUA: colorful, sem o u.'),
  'en:tire:n:1': why('Reino Unido: **tyre**. EUA: **tire**. Pneu furado é **a flat tyre**.'),
  'en:practice:v:1': why('Reino Unido: o verbo é **practise** e o substantivo, **practice**. EUA: **practice** para os dois.'),
  'en:neighborhood:n:1': why('É o bairro. Quem mora ao lado é **neighbour**. Nos EUA, os dois perdem o u: **neighbor**.'),
  'en:kilometer:n:1': why('Reino Unido: **kilometre**, mas a estrada é em milhas: **mile**, que tem 1,6 km. EUA: **kilometer**, quase só na ciência.'),
  'en:recognize:v:1': why('O **g** se fala: "RÉ-cog-naiz". EUA: sempre com z, **recognize**.'),
  'en:flavor:n:1': why('É o sabor à escolha: sorvete, suco. O gosto na boca é **taste**. EUA: **flavor**.'),
  'en:cozy:adj:1': why('Rima com **rosy**. EUA: **cozy**.'),
  'en:theater:n:1': why('É o teatro; o cinema é **cinema**. O th é o de think. EUA: **theater**.'),
  'en:harbor:n:1': why('É a parte abrigada, onde os barcos param. EUA: **harbor**.'),
  'en:neighbor:n:1': why('O **gh** não se fala: "NEI-ber". EUA: **neighbor**.'),
  'en:organize:v:1': why('A força fica no começo: **ÓR**-ga-naiz. EUA: sempre com z, **organize**.'),
}

/** The trail's sentences go on cards of either trip: they get the British vocabulary too. */
const trailSentence = (e: GapSentence): GapSentence => ({ ...e, text: inBritishEnglish(e.text), answer: britishSpelling(e.answer) })

export const course: CourseContent = {
  phases,
  cities: allCities,
  packs: britishPacks,
  wildcards: wildcards.map((w) => ({
    ...w,
    senses: w.senses.map((s) => inBritish({ ...s, examples: s.examples.map(trailSentence) })),
    fromRoute: w.fromRoute.map((r) => ({ ...r, examples: r.examples.map(trailSentence) })),
  })),
  extraExamples: {}, // already with each card (phases.ts)
  explanations: { ...Object.fromEntries(Object.entries(EXPLANATIONS).map(([id, e]) => [id, explainInBritish(e)])), ...SPELLING_NOTES, ...PACK_EXPLANATIONS },
}
