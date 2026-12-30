import type { Dialogue, GapSentence, Phase, Sense } from '../../types.ts'
import { EXTRA_EXAMPLES } from '../examples/index.ts'
import { TENSES } from '../examples/helpers.ts'
import { dialogueInBritish, inBritish } from './inBritish.ts'
import type { TripSentences } from './sentences.ts'
import { inBritishEnglish } from './vocabulary.ts'

// A B1 or B2 stop of the 🎡 British trip: a city of the American trip told in another place. The
// file of the stop (cities/) only says what changes; everything else comes from the American city.

/** [text, Portuguese], plus [answer, wrong options, other accepted answers] when what is asked changes ('' = no blank, whole lines). */
type RetoldTurn = [string, string, string?, string[]?, string[]?]

interface RetoldTalk {
  /** Who talks to the traveler (in the boss talks, it is always the boss). */
  with?: string
  /** What is going on: [English, Portuguese]. */
  scene?: [string, string]
  /** Name of the conversation and its short description in Portuguese. */
  title?: [string, string]
  /** The lines that change, by position. */
  [turn: number]: RetoldTurn
}

export interface Stop {
  /** The American city whose words are learned here. */
  from: Phase
  arrival: string
  /** Words that only the British trip teaches, by the id of the American card each one replaces. */
  words?: Record<string, Sense>
  /** [English, Portuguese], by sense id without "en:". */
  definitions?: Record<string, [string, string]>
  sentences: TripSentences
  /** [the situation in Portuguese, sentence, its Portuguese], by phrase id without "en:phr:". */
  phrases: Record<string, [string, string, string]>
  /** By dialogue id without "en:dlg:", or boss0, boss1... for the talks with the boss. */
  talks: Record<string, RetoldTalk>
}

function retell(d: Dialogue, talk: RetoldTalk = {}, partner = { ...d.partner, name: talk.with ?? d.partner.name }): Dialogue {
  const [scene, scenePt] = talk.scene ?? [inBritishEnglish(d.scene), d.scenePt]
  return dialogueInBritish({
    scene, scenePt, partner,
    turns: d.turns.map((turn, i) => {
      if (!talk[i]) return { ...turn, text: inBritishEnglish(turn.text) }
      const [text, pt, answer, wrong, accepted] = talk[i]
      return { ...turn, text, pt, ...(answer ? { answer, accepted } : {}), ...(wrong ? { wrong } : {}) }
    }),
  })
}

/** The blanks of a conversation, one sentence each, as the course of the American trip builds them. */
const blanksOf = (d: Dialogue): GapSentence[] =>
  d.turns.filter((t) => t.speaker === 'you' && t.answer).map((t) => ({ text: t.text, answer: t.answer!, pt: t.pt, accepted: t.accepted, wrong: t.wrong }))

export function tellStop(stop: Stop, boss: { name: string; icon: string }): Pick<Phase, 'cefr' | 'arrival' | 'senses' | 'phrases' | 'dialogues' | 'bossTalks'> {
  const word = (s: Sense): Sense => {
    if (stop.words?.[s.id]) return inBritish(stop.words[s.id])
    const id = s.id.slice(3)
    const [definition, definitionPt] = stop.definitions?.[id] ?? [inBritishEnglish(s.definition), s.definitionPt]
    const examples = [...s.examples, ...(EXTRA_EXAMPLES[s.id] ?? [])].map((e, i): GapSentence => {
      const retold = stop.sentences[id]?.[i]
      if (!retold) return { ...e, text: inBritishEnglish(e.text) }
      const [text, answer, pt, tense] = retold
      return { ...e, text, answer, pt, ...(tense ? { tense: TENSES[tense] } : {}) }
    })
    return inBritish({ ...s, definition, definitionPt, examples })
  }
  const phrase = (s: Sense): Sense => {
    if (stop.words?.[s.id]) return inBritish(stop.words[s.id])
    const [definitionPt, text, pt] = stop.phrases[s.id.slice(7)] ?? [s.definitionPt, inBritishEnglish(s.examples[0].text), s.examples[0].pt]
    return inBritish({ ...s, definitionPt, examples: s.examples.map((e) => ({ ...e, text, pt })) })
  }
  const conversation = (s: Sense): Sense => {
    const talk = stop.talks[s.id.slice(7)]
    const dialogue = retell(s.dialogue!, talk)
    const [lemma, translationPt] = talk?.title ?? [s.lemma, s.translationPt]
    return { ...s, lemma: inBritishEnglish(lemma), translationPt, definition: dialogue.scene, definitionPt: dialogue.scenePt, dialogue, examples: blanksOf(dialogue) }
  }
  return {
    cefr: stop.from.cefr, arrival: stop.arrival,
    senses: stop.from.senses.map(word),
    phrases: stop.from.phrases?.map(phrase),
    dialogues: stop.from.dialogues?.map(conversation),
    bossTalks: stop.from.bossTalks?.map((d, i) => retell(d, stop.talks[`boss${i}`], boss)),
  }
}
