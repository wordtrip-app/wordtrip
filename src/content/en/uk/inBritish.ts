import type { Dialogue, Explanation, GapSentence, Sense, VerbForms } from '../../types.ts'
import { britishSpelling } from '../britishSpelling.ts'

// A card shown in the British spelling: a copy, the original keeps the American one.

const spell = britishSpelling

/** "practice" is the one verb the table can't tell from the noun. */
export const spellVerb = (word: string) => spell(word).replace(/^practice(s?)$/, 'practise$1')

/** "gotten (US) / got (UK)" shows only the British form here. */
const britishForm = (form: string) => spellVerb(form.split(' / ').find((f) => f.endsWith(' (UK)'))?.replace(' (UK)', '') ?? form)

export const britishForms = (f: VerbForms): VerbForms =>
  ({ ...f, thirdPerson: britishForm(f.thirdPerson), past: britishForm(f.past), pastParticiple: britishForm(f.pastParticiple), ing: britishForm(f.ing) })

export const dialogueInBritish = (d: Dialogue): Dialogue => ({
  ...d, scene: spell(d.scene),
  turns: d.turns.map((t) => ({ ...t, text: spell(t.text), answer: t.answer && spell(t.answer), accepted: t.accepted?.map(spell), wrong: t.wrong?.map(spell) })),
})

export function inBritish(s: Sense): Sense {
  // Bible passages keep the wording of their translation.
  if (s.passage) return s
  const isPractise = s.pos === 'verb' && s.lemma === 'practice'
  const word = isPractise ? spellVerb : spell
  const lemma = word(s.lemma)
  const sentence = (e: GapSentence): GapSentence =>
    ({ ...e, text: spell(e.text), answer: word(e.answer), ...(e.accepted ? { accepted: e.accepted.map(spell) } : {}), ...(e.wrong ? { wrong: e.wrong.map(spell) } : {}) })
  return {
    ...s, lemma,
    definition: spell(s.definition),
    synonyms: s.synonyms.map(spell).filter((w) => w !== lemma),
    antonym: s.antonym && spell(s.antonym),
    examples: s.examples.map(sentence),
    forms: s.forms && britishForms(s.forms),
    ...(s.dialogue ? { dialogue: dialogueInBritish(s.dialogue) } : {}),
  }
}

/** Only the English inside an Explicação changes: the words in bold and the examples. */
const spellBold = (text: string) => text.replace(/\*\*[^*]+\*\*/g, spell)

export const explainInBritish = (e: Explanation): Explanation => ({
  lead: spellBold(e.lead),
  blocks: e.blocks.map((b) => ({
    title: b.title, text: spellBold(b.text),
    rows: b.rows.map(([shown, ...rest]) => [spell(shown), ...rest] as typeof b.rows[number]),
  })),
})
