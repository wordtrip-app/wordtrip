import { describe, expect, it, vi } from 'vitest'

// The French course runs in developer mode with the language switched, so the saved choice has to be
// there before any module reads it.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'fr' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { DB_NAME } from '../../db/db.ts'
import { FrenchDictionary } from '../../dictionary/french.ts'
import { makeGap } from '../../explorer/explorer.ts'
import { makeBossQuestions, MOTORHOME_UPGRADES, senseOfLine, talkSenseIds } from '../../game/boss.ts'
import { CUSTOMS_QUESTIONS, customsPool } from '../../game/customs.ts'
import { customsStatus } from '../../game/road.ts'
import { featuresOpenedBy, tripState } from '../../game/features.ts'
import { FRENCH_EDITS } from '../../manual/french.ts'
import { MANUAL } from '../../manual/topics.ts'
import source from '../../manual/topics.ts?raw'
import { dictationPacks } from '../../dictation/packs.ts'
import { checkAnswer } from '../../study/answer.ts'
import { errorKind, topicOfMistake } from '../../study/errorKind.ts'
import { grammarTip } from '../../study/grammarTip.ts'
import { blankOptions, blankStarts, passageVerses, ptWithBlanks, verseNumbers } from '../../study/passage.ts'
import { distractors } from '../../study/session.ts'
import { isCardSynonym } from '../../study/synonym.ts'
import { countryOf } from '../countries.ts'
import { allCities } from '../en/journey.ts'
import { packs as englishPacks } from '../en/packs/index.ts'
import { SHOP_DECKS } from '../en/whoami/shop.ts'
import { englishIpa, englishParts } from '../es/english.ts'
import { spanishCities } from '../es/journey.ts'
import { allSenses, cities, getWildcardOfSense, packs, phases, wildcards } from '../index.ts'
import { CUSTOMS_OFFICERS, STORIES } from '../stories.ts'
import type { Dialogue } from '../types.ts'
import { elides, startAfter } from './elision.ts'
import { frenchRows } from './formRows.ts'
import { feminine, frenchPlural, frenchSlot, inFrenchSlot } from './forms.ts'
import { frenchIpa } from './ipa.ts'
import { conjugate } from './verbs.ts'

const senses = phases.flatMap((p) => p.senses)
const sense = (lemma: string) => senses.find((s) => s.lemma === lemma)!

describe('the French course', () => {
  it('serves only French content, in a database of its own', () => {
    expect(DB_NAME).toBe('wordtrip-fr-dev')
    expect(allSenses().every((s) => s.id.startsWith('fr:'))).toBe(true)
    expect(wildcards.every((w) => w.id.startsWith('fr:wild:'))).toBe(true)
  })
  it('plans 80 cities in legs of the English size, none of them on the other routes', () => {
    expect(cities.map((c) => c.number)).toEqual(Array.from({ length: 80 }, (_, i) => i + 1))
    expect(['A1', 'A2', 'B1', 'B2'].map((l) => cities.filter((c) => c.cefr === l).length)).toEqual([12, 12, 26, 30])
    const others = new Set([...allCities.slice(1), ...spanishCities.slice(1)].map((c) => c.name))
    expect(cities.slice(1).filter((c) => others.has(c.name))).toEqual([])
    expect(new Set(cities.map((c) => c.name)).size).toBe(80)
  })
  it('goes place by place, never comes back to one, and crosses a border at every Aduana', () => {
    const places = cities.map((c) => (c.cefr === 'A1' ? 'Brasil' : c.region))
    const visits = places.filter((c, i, all) => c !== all[i - 1])
    expect(new Set(visits).size).toBe(visits.length)
    for (const last of [11, 23, 49]) expect(places[last]).not.toBe(places[last + 1])
    // Outside Brazil, every place has a flag of its own or of its country, never the default one.
    expect(cities.filter((c) => c.cefr !== 'A1' && countryOf(c) === 'US')).toEqual([])
  })
  it('has 50 senses, a boss and a curiosity in every city that is out', () => {
    expect(cities.filter((c) => c.available).map((c) => c.phaseId)).toEqual(phases.map((p) => p.id))
    for (const p of phases) {
      expect(p.senses).toHaveLength(50)
      expect(STORIES[p.id].boss.name).toBeTruthy()
      expect(STORIES[p.id].curiosity.fr).toBeTruthy()
    }
    expect(new Set(senses.map((s) => s.id)).size).toBe(senses.length)
    expect(new Set(Object.values(CUSTOMS_OFFICERS).map((o) => o.name)).size).toBe(4)
    expect(MOTORHOME_UPGRADES).toHaveLength(4)
  })
  it('opens the map without the CNH, and each part with its boss', () => {
    expect(tripState([], 'zero').license).toBe(true)
    expect(featuresOpenedBy('fr:a1:02').map((f) => f.id)).toEqual(['workshop'])
    expect(featuresOpenedBy('fr:a1:03').map((f) => f.id)).toEqual([])
  })
  it.each([['A1', 12], ['A2', 12], ['B1', 26], ['B2', 30]] as const)('has the whole %s leg, and its Aduana asks 50 words from its %i cities', (leg, size) => {
    expect(phases.filter((p) => p.cefr === leg)).toHaveLength(size)
    const pool = customsPool(cities.filter((c) => c.cefr === leg), phases, senses.map((s) => ({ senseId: s.id })))
    expect(pool).toHaveLength(size * 50)
    expect(makeBossQuestions(pool, CUSTOMS_QUESTIONS)).toHaveLength(50)
  })
  it('opens the last customs only after the boss of the Eiffel Tower', () => {
    const leg = cities.filter((c) => c.cefr === 'B2')
    const wins = leg.map((c) => ({ phaseId: c.phaseId, at: new Date(), correct: 20, total: 20, passed: true }))
    expect(cities.every((c) => c.available)).toBe(true)
    expect(leg.at(-1)!.name).toBe('Torre Eiffel')
    expect(customsStatus(leg, wins.slice(0, 29))).toBe('ahead')
    expect(customsStatus(leg, wins)).toBe('current')
  })
  it('has a boss of its own in every city', () => {
    const bosses = phases.map((p) => STORIES[p.id].boss)
    expect(new Set(bosses.map((b) => b.name)).size).toBe(phases.length)
  })
  it('asks 20 questions in the boss of the first city', () => {
    expect(makeBossQuestions(phases[0].senses, 20)).toHaveLength(20)
  })
})

describe('French cards', () => {
  const tokens = (t: string) => t.toLowerCase().replace(/’/g, "'").split(/[^\p{L}_'-]+|(?<=')/u).filter(Boolean)
  it.each(senses.map((s) => [s.id, s] as const))('%s', (_id, s) => {
    for (const field of [s.definition, s.definitionPt, s.translationPt, s.english, s.ipaUS, s.ipaUK]) expect(field).toBeTruthy()
    // Missing one? Run scripts/build-english-ipa.mjs.
    expect(englishIpa(s.english!).split(', '), 'IPA of the English word').toHaveLength(englishParts(s.english!).length)
    if (s.pos === 'noun') expect(s.gender).toBeTruthy()
    // Every verb and its synonyms conjugate, so a synonym typed in the sentence's form is accepted.
    if (s.pos === 'verb') for (const v of [s.lemma, ...s.synonyms]) expect(conjugate(v), v).not.toBeNull()
    expect(new Set(s.examples.map((e) => e.text)).size).toBeGreaterThanOrEqual(3)
    const defined = tokens(s.definition)
    expect(defined, 'the definition gives the word away').not.toContain(s.lemma)
    for (const e of s.examples) {
      expect(e.text.split('____')).toHaveLength(2)
      expect(e.pt).toBeTruthy()
      const a = e.answer.toLowerCase()
      expect(tokens(e.text), `"${e.text}" gives the answer away`).not.toContain(a)
      expect(a === s.lemma.toLowerCase() || frenchSlot(s.lemma, a) !== null, `${e.answer} is a form of ${s.lemma}`).toBe(true)
      expect(defined, `the definition gives "${a}" away`).not.toContain(a)
      const options = distractors(s, allSenses(), Math.random, e)
      expect(new Set([...options.map((w) => w.toLowerCase()), a]).size).toBe(4)
      // "l'____" would tell the only word with a vowel: the options start like the answer.
      const start = startAfter(e.text.split('____')[0])
      if (start) for (const w of [...options, a]) expect(elides(w), `${e.text}: ${w}`).toBe(start === 'vowel')
    }
  })
  it.each(senses.map((s) => [s.id, s] as const))('explains %s', (_id, s) => {
    const { lead, blocks } = s.explanation!
    expect(blocks.length).toBeGreaterThanOrEqual(1)
    expect(blocks.length).toBeLessThanOrEqual(3)
    for (const { title, text, rows } of blocks) {
      expect(title && text).toBeTruthy()
      expect(rows.length).toBeGreaterThanOrEqual(1)
      for (const [french, pt, ipa] of rows) expect(french && pt && (ipa ?? 'rules')).toBeTruthy()
    }
    // A lone ** would show up on the screen, and [ ] / | are leftovers of a draft.
    for (const text of [lead, ...blocks.flatMap((b) => [b.title, b.text, ...b.rows.map(([french]) => french)])]) {
      expect(text.split('**').length % 2, text).toBe(1)
      expect(text).not.toMatch(/[[\]|]/)
    }
  })
  it('shows the short form in one of the sentences of a word that has it', () => {
    for (const lemma of ['je', 'parce que']) expect(sense(lemma).examples.some((e) => e.answer.endsWith("'")), lemma).toBe(true)
  })
})

describe('French shop packs', () => {
  const all = packs.flatMap((p) => p.senses)
  const words = all.filter((s) => s.kind !== 'passage')
  const passages = all.filter((s) => s.kind === 'passage')
  const tokens = (t: string) => t.toLowerCase().replace(/’/g, "'").split(/[^\p{L}_'-]+|(?<=')/u).filter(Boolean)

  it('has packs of 30 words, with the slug, shelf and theme of an English pack', () => {
    for (const p of packs) {
      const english = englishPacks.find((e) => e.id.replace('en:', 'fr:') === p.id)
      expect(english, p.id).toBeTruthy()
      expect([p.shelf, p.theme, p.icon], p.id).toEqual([english!.shelf, english!.theme, english!.icon])
      expect(p.senses, p.id).toHaveLength(30)
      expect(p.devOnly, p.id).toBe(true)
      for (const text of [p.title, p.subtitle, p.about, p.souvenir.icon, p.souvenir.name, p.boss.icon, p.boss.name, p.boss.about]) expect(text, p.id).toBeTruthy()
      expect(`${p.about} ${p.boss.about}`, p.id).not.toMatch(/inglês|espanhol/)
    }
    expect(new Set(packs.map((p) => p.id)).size).toBe(packs.length)
    expect(SHOP_DECKS).toHaveLength(7)
    expect(dictationPacks).toHaveLength(3)
  })
  it('teaches words that are neither on the route nor in another pack', () => {
    const route = new Set([...senses, ...phases.flatMap((p) => p.phrases ?? [])].map((s) => s.lemma.toLowerCase()))
    expect(words.filter((s) => route.has(s.lemma.toLowerCase())).map((s) => s.lemma)).toEqual([])
    expect(words.map((s) => s.lemma.toLowerCase()).filter((l, i, list) => list.indexOf(l) !== i)).toEqual([])
    expect(new Set([...senses, ...all].map((s) => s.id)).size).toBe(senses.length + all.length)
  })
  it.each(words.map((s) => [s.id, s] as const))('%s', (_id, s) => {
    for (const field of [s.definition, s.definitionPt, s.translationPt, s.english, s.ipaUS, s.ipaUK]) expect(field).toBeTruthy()
    expect(englishIpa(s.english!).split(', '), 'IPA of the English word').toHaveLength(englishParts(s.english!).length)
    if (s.pos === 'noun') expect(s.gender).toBeTruthy()
    if (s.pos === 'verb') for (const v of [s.lemma, ...s.synonyms]) expect(conjugate(v), v).not.toBeNull()
    expect(s.examples).toHaveLength(getWildcardOfSense(s.id) ? 4 : 1)
    const [e] = s.examples
    expect(e.text.split('____')).toHaveLength(2)
    expect(e.text).not.toMatch(/\d/)
    expect(e.pt).toBeTruthy()
    const answer = e.answer.toLowerCase()
    expect(answer === s.lemma.toLowerCase() || frenchSlot(s.lemma, answer) !== null, `${e.answer} is a form of ${s.lemma}`).toBe(true)
    for (const text of [s.definition, e.text]) expect(tokens(text).filter((w) => w === s.lemma.toLowerCase() || w === answer), text).toEqual([])
    const wrong = distractors(s, allSenses(), Math.random, e).map((w) => w.toLowerCase())
    expect(new Set([...wrong, answer]).size).toBe(4)
    const start = startAfter(e.text.split('____')[0])
    if (start) for (const w of [...wrong, answer]) expect(elides(w), `${e.text}: ${w}`).toBe(start === 'vowel')
  })
  it.each(all.map((s) => [s.id, s] as const))('explains %s, briefly', (_id, s) => {
    const { lead, blocks } = s.explanation!
    expect(lead).toBeTruthy()
    expect(blocks.length).toBeLessThanOrEqual(1)
    for (const { title, text, rows } of blocks) {
      expect(title && text).toBeTruthy()
      expect(rows.length).toBeGreaterThanOrEqual(1)
    }
    for (const text of [lead, ...blocks.flatMap((b) => [b.title, b.text, ...b.rows.map(([french]) => french)])]) {
      expect(text.split('**').length % 2, text).toBe(1)
      expect(text).not.toMatch(/[[\]|]/)
    }
  })
  it('leaves the answers of every Bible passage out of its translation until the card is answered', () => {
    for (const { passage: p } of passages) expect(passageVerses(p!).filter((v) => v.pt).map((v) => v.number), p!.reference).toEqual(verseNumbers(p!.reference))
    const open = passages.filter(({ passage: p }) => p!.blanks.some((b) => !b.ptWords || ptWithBlanks({ ...p!, blanks: [b] }) === p!.pt))
    expect(open.map((s) => s.id)).toEqual([])
  })
  it.each(passages.map((s) => [s.id, s] as const))('%s', (_id, s) => {
    const p = s.passage!
    for (const field of [p.reference, p.referencePt, p.text, p.pt, s.english, s.definition]) expect(field).toBeTruthy()
    expect(englishIpa(s.english!)).toBeTruthy()
    // The version used says Yahweh; the cards say "le Seigneur".
    expect(`${p.text} ${p.pt}`).not.toMatch(/Yahweh/i)
    if (s.pos === 'verb') expect(conjugate(s.lemma)).not.toBeNull()
    const [fresh] = p.blanks
    expect(fresh.isNew).toBe(true)
    const answer = fresh.answer.toLowerCase()
    expect(answer === s.lemma.toLowerCase() || frenchSlot(s.lemma, answer) !== null, `${answer} is a form of ${s.lemma}`).toBe(true)
    expect(blankStarts(p).every((at) => at >= 0)).toBe(true)
    // Each blank's word is in the text only once, so the text never gives it away.
    for (const b of p.blanks) {
      expect(tokens(p.text).filter((w) => w === b.answer.toLowerCase()), b.answer).toHaveLength(1)
      expect(tokens(b.meaning!), b.answer).not.toContain(b.answer.toLowerCase())
      expect(new Set(blankOptions(b, passages.flatMap((x) => x.passage!.blanks.map((y) => y.answer)))).size).toBe(4)
    }
  })
  it('never repeats a Bible passage or its new word', () => {
    expect(new Set(passages.map((s) => s.passage!.reference)).size).toBe(passages.length)
    expect(new Set(passages.map((s) => s.lemma)).size).toBe(passages.length)
  })
  it('knows the plural of compound nouns', () => {
    expect(['belle-mère', 'jeu vidéo', 'station-service', 'coup de sifflet', 'demi-finale', 'chou-fleur', 'rond-point', 'pain au chocolat'].map(frenchPlural))
      .toEqual(['belles-mères', 'jeux vidéo', 'stations-service', 'coups de sifflet', 'demi-finales', 'choux-fleurs', 'ronds-points', 'pains au chocolat'])
  })
})

describe('French phrases', () => {
  const words = (t: string) => t.toLowerCase().match(/[\p{L}\d]+/gu) ?? []
  const phrases = phases.flatMap((p) => p.phrases ?? [])

  it('come in fives in the last three A2 cities, in tens in the B1 and in fifteens in the B2, with ids of their own', () => {
    for (const p of phases) expect(p.phrases?.length ?? 0, p.id).toBe(p.cefr === 'B2' ? 15 : p.cefr === 'B1' ? 10 : p.number >= 22 ? 5 : 0)
    expect(new Set([...senses, ...phrases].map((s) => s.id)).size).toBe(senses.length + phrases.length)
  })
  it.each(phrases.map((s) => [s.lemma, s] as const))('%s', (_text, s) => {
    const [e] = s.examples
    expect(s.kind).toBe('phrase')
    for (const field of [s.definition, s.definitionPt, s.translationPt, s.ipaUS, s.explanation?.lead, e.pt]) expect(field).toBeTruthy()
    expect(e.text.split('____')).toHaveLength(2)
    expect(words(s.lemma)).toContain(e.answer.toLowerCase())
    expect(words(e.text)).not.toContain(e.answer.toLowerCase())
    expect(new Set([...e.wrong!, e.answer]).size).toBe(4)
    expect(words(s.definition)).not.toContain(e.answer.toLowerCase())
    expect(englishIpa(s.english!), s.english).toBeTruthy()
    for (const text of [s.explanation!.lead, ...s.explanation!.blocks.flatMap((b) => [b.title, b.text, ...b.rows.map(([french]) => french)])]) {
      expect(text.split('**').length % 2, text).toBe(1)
      expect(text).not.toMatch(/[[\]|]/)
    }
  })
})

describe('French conversations', () => {
  const words = (t: string) => t.toLowerCase().match(/[\p{L}\d]+/gu) ?? []
  const talkative = phases.filter((p) => p.cefr === 'B1' || p.cefr === 'B2')
  const wellFormed = (d: Dialogue, name: string) => {
    for (const t of d.turns) {
      expect(t.pt.length, t.text).toBeGreaterThan(1)
      const blanks = t.text.split('____').length - 1
      if (t.speaker === 'them') { expect(blanks, t.text).toBe(0); continue }
      expect(new Set(t.wrong).size, t.text).toBe(3)
      expect(blanks, t.text).toBe(t.answer ? 1 : 0)
      for (const w of t.wrong!) expect([t.text, t.answer, ...(t.accepted ?? [])], `${name}: ${w}`).not.toContain(w)
      if (t.answer) expect(words(t.text), `${name}: gives "${t.answer}" away`).not.toContain(t.answer.toLowerCase())
    }
  }

  it.each(talkative.map((p) => [p.city, p] as const))('%s has its dialogues and its boss conversations, made of the sentences of its lesson', (_city, p) => {
    // The B1 has three short dialogues and three talks; the B2 a long dialogue and two arguments, three in the last city.
    const b2 = p.cefr === 'B2'
    const lines = (d: Dialogue) => d.turns.filter((t) => t.speaker === 'you').length
    expect(p.dialogues).toHaveLength(b2 ? 1 : 3)
    expect(p.bossTalks).toHaveLength(b2 && p.number < 80 ? 2 : 3)
    for (const d of p.dialogues!) expect(lines(d.dialogue!), d.id).toBeGreaterThanOrEqual(b2 ? 10 : 5)
    for (const d of p.dialogues!) wellFormed(d.dialogue!, d.id)
    for (const d of p.bossTalks!) {
      wellFormed(d, p.id)
      expect(d.partner.name).toBe(STORIES[p.id].boss.name)
      expect(lines(d)).toBeGreaterThanOrEqual(b2 ? 10 : 8)
    }
    const lessons = [...p.senses, ...p.phrases!].flatMap((s) => s.examples).map((e) => e.text.replace('____', `[${e.answer}]`).toLowerCase())
    for (const t of [...p.dialogues!.map((d) => d.dialogue!), ...p.bossTalks!].flatMap((d) => d.turns)) {
      if (!t.answer) continue
      const said = t.text.replace('____', `[${t.answer}]`).toLowerCase()
      expect(lessons.some((l) => said.includes(l)), `"${t.text}" should repeat a sentence of the lesson`).toBe(true)
      expect(senseOfLine(p, t), t.text).toBeDefined()
    }
  })
  it.each(talkative.map((p) => [p.city, p] as const))('%s asks each word in a single boss conversation', (_city, p) => {
    const asked = p.bossTalks!.flatMap((d) => talkSenseIds(p, d))
    expect(asked.filter((id, i) => asked.indexOf(id) !== i)).toEqual([])
  })
  it('gives every conversation an id of its own', () => {
    const ids = talkative.flatMap((p) => p.dialogues!.map((d) => d.id))
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('French verbs', () => {
  it('conjugates regular verbs, keeping the sound of the stem', () => {
    expect(conjugate('parler')!.present).toEqual(['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'])
    expect(conjugate('finir')!.present).toEqual(['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'])
    expect(conjugate('finir')!.imparfait[0]).toBe('finissais')
    expect(conjugate("s'appeler")!.present).toEqual(['appelle', 'appelles', 'appelle', 'appelons', 'appelez', 'appellent'])
    expect(conjugate('appeler')!.futur[0]).toBe('appellerai')
    expect(conjugate('posséder')!.futur[0]).toBe('posséderai')
    expect(conjugate('parler')!.irregular).toBe(false)
  })
  it('conjugates irregular ones', () => {
    expect(conjugate('être')!.present).toEqual(['suis', 'es', 'est', 'sommes', 'êtes', 'sont'])
    expect(conjugate('être')!.imparfait[0]).toBe('étais')
    expect(conjugate('faire')!.present).toEqual(['fais', 'fais', 'fait', 'faisons', 'faites', 'font'])
    expect(conjugate('aller')!.subjonctif).toEqual(['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'])
    expect(conjugate('venir')!.present).toEqual(['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'])
    expect(conjugate('venir')!.subjonctif).toEqual(['vienne', 'viennes', 'vienne', 'venions', 'veniez', 'viennent'])
    expect(conjugate('voir')!.futur[0]).toBe('verrai')
    expect(conjugate('voir')!.subjonctif[3]).toBe('voyions')
    expect(conjugate('prendre')!.participe).toBe('pris')
    expect(conjugate('dire')!.present[4]).toBe('dites')
    expect(conjugate('dire')!.futur[0]).toBe('dirai')
    expect(conjugate('savoir')!.imperatif).toEqual(['sache', 'sachons', 'sachez'])
    expect(conjugate('parler')!.imperatif).toEqual(['parle', 'parlons', 'parlez'])
    expect(conjugate('craindre')!.present).toEqual(['crains', 'crains', 'craint', 'craignons', 'craignez', 'craignent'])
    expect(conjugate('peindre')!.participe).toBe('peint')
    expect(conjugate('convaincre')!.present).toEqual(['convaincs', 'convaincs', 'convainc', 'convainquons', 'convainquez', 'convainquent'])
    expect(conjugate('valoir')!.present).toEqual(['vaux', 'vaux', 'vaut', 'valons', 'valez', 'valent'])
    expect(conjugate('valoir')!.subjonctif[0]).toBe('vaille')
    expect(conjugate('battre')!.present.slice(0, 4)).toEqual(['bats', 'bats', 'bat', 'battons'])
    expect(conjugate('mourir')!.futur[0]).toBe('mourrai')
    expect(conjugate('naître')!.participe).toBe('né')
    expect(conjugate('essuyer')!.present.slice(2, 4)).toEqual(['essuie', 'essuyons'])
    expect(conjugate('jeter')!.present.slice(2, 4)).toEqual(['jette', 'jetons'])
    expect(conjugate('inventé')).toBeNull()
  })
  it('conjugates the verbs that only have "il"', () => {
    expect(conjugate('pleuvoir')!.present.filter(Boolean)).toEqual(['pleut'])
    expect(conjugate('falloir')!.participe).toBe('fallu')
    expect(frenchRows(sense('falloir'))!.rows.map(([, f]) => f)).toContain('il faut')
  })
  it('finds and builds forms', () => {
    expect(frenchSlot('aller', 'allées')).toBe('fr:v:participe:fp')
    expect(frenchSlot('je', "J'")).toBe('fr:short')
    expect(frenchSlot('nouveau', 'nouvel')).toBe('fr:a:vowel')
    expect(inFrenchSlot('venir', 'fr:v:participe:fs')).toBe('venue')
    expect(['maison', 'bateau', 'journal', 'temps', 'cheveu', 'grand-mère', 'salle de bains'].map(frenchPlural)).toEqual(['maisons', 'bateaux', 'journaux', 'temps', 'cheveux', 'grands-mères', 'salles de bains'])
    expect(['petit', 'bon', 'heureux', 'cher', 'actif', 'jeune', 'nouveau'].map(feminine)).toEqual(['petite', 'bonne', 'heureuse', 'chère', 'active', 'jeune', 'nouvelle'])
  })
  it('shows un or une, and the pronoun of a reflexive verb', () => {
    expect(frenchRows(sense('ami'))!.rows).toEqual([['Singular', 'un ami'], ['Com "o, a"', "l'ami"], ['Plural', 'des amis']])
    expect(frenchRows(sense('maison'))!.rows[0]).toEqual(['Singular', 'une maison'])
    expect(frenchRows(sense("s'appeler"))!.rows.map(([, f]) => f)).toEqual(["m'appelle", "t'appelles", "s'appelle", 'nous appelons', 'vous appelez', "s'appellent"])
    expect(frenchRows(sense('habiter'))!.more).toContainEqual(['Imperfeito', "j'habitais"])
    expect(frenchRows(sense('aller'))!.more![0]).toEqual(['Passado', 'je suis allé'])
  })
})

describe('French IPA', () => {
  it.each([
    ['maison', 'mɛzɔ̃', 'mɛzɔ̃'], ['petit', 'pəti', 'pətsi'], ['tu', 'ty', 'tsy'], ['dire', 'diʁ', 'dziʁ'], ['ville', 'vil', 'vɪl'], ['femme', 'fam', 'fam'],
    ["aujourd'hui", 'oʒuʁdɥi', 'oʒuʁdzɥi'], ['parlent', 'paʁl', 'paʁl'], ['parlé', 'paʁle', 'paʁle'], ['est', 'ɛ', 'ɛ'], ['famille', 'famij', 'famij'], ['œil', 'œj', 'œj'],
    ['deux', 'dø', 'dø'], ['chien', 'ʃjɛ̃', 'ʃjɛ̃'], ['bonne', 'bɔn', 'bɔn'], ['eau', 'o', 'o'], ["j'habite", 'ʒabit', 'ʒabɪt'],
    // Two words with one spelling: the one of the cards.
    ['fils', 'fis', 'fɪs'], ['bus', 'bys', 'bʏs'], ['content', 'kɔ̃tɑ̃', 'kɔ̃tɑ̃'], ['peut-être', 'pøtɛtʁ', 'pøtɛtʁ'],
    // Liaison and the inverted question.
    ["c'est ouvert", 'sɛt‿uvɛʁ', 'sɛt‿uvɛʁ'], ['un et deux', 'œ̃ e dø', 'œ̃ e dø'], ['vas-y', 'vazi', 'vazi'],
    ['les enfants', 'lez‿ɑ̃fɑ̃', 'lez‿ɑ̃fɑ̃'], ['des maisons', 'de mɛzɔ̃', 'de mɛzɔ̃'],
  ])('%s', (word, france, quebec) => {
    expect(frenchIpa(word, 'france')).toBe(france)
    expect(frenchIpa(word, 'quebec')).toBe(quebec)
  })
  it('tells "le sens" from "je sens"', () => {
    expect(['le sens', 'je me sens bien'].map((t) => frenchIpa(t, 'france'))).toEqual(['lə sɑ̃s', 'ʒə mə sɑ̃ bjɛ̃'])
    expect(frenchIpa('sens', 'france', true)).toBe('sɑ̃')
  })
})

describe('French answers', () => {
  it.each([
    // The spelling only: Quase.
    ['ca', 'ça', 'typo'], ['tres', 'très', 'typo'], ['etes', 'êtes', 'typo'], ['garcon', 'garçon', 'typo'], ['grand mère', 'grand-mère', 'typo'], ['aujourdhui', "aujourd'hui", 'typo'],
    // Another word, or another form of the verb: a mistake.
    ['ou', 'où', 'wrong'], ['sur', 'sûr', 'wrong'], ['a', 'à', 'wrong'], ['jeune', 'jeûne', 'wrong'], ['parle', 'parlé', 'wrong'], ['maisn', 'maison', 'wrong'],
    // One spelling or the other.
    ['coeur', 'cœur', 'correct'], ['aujourd’hui', "aujourd'hui", 'correct'], ['Où', 'où', 'correct'],
    // The short forms.
    ["j'", "J'", 'correct'], ['j', "J'", 'correct'], ['je', "J'", 'typo'], ["j'", 'je', 'typo'], ['parce que', "parce qu'", 'typo'], ["d'", "J'", 'wrong'],
    // The article typed with the noun.
    ['la maison', 'maison', 'correct'], ['une maison', 'maison', 'correct'], ['les maisons', 'maisons', 'correct'], ['le maison', 'maison', 'wrong'], ["l'ami", 'ami', 'correct'], ['le ami', 'ami', 'wrong'],
    ['le parle', 'parle', 'wrong'],
  ] as const)('%s for %s: %s', (typed, expected, check) => expect(checkAnswer(typed, expected)).toBe(check))

  it('names the mistake and explains it, pointing to its Gramática topic', () => {
    expect(errorKind('avoir', 'a', 'ai')).toBe('conjugation')
    expect(grammarTip('avoir', 'a', 'ai')?.title).toBe('Presente, com je: avoir → ai')
    expect(errorKind('petit', 'petit', 'petite')).toBe('agreement')
    expect(errorKind('maison', 'le maison', 'maison')).toBe('agreement')
    expect(grammarTip('maison', 'le maison', 'maison')?.title).toBe('maison é feminino: une maison')
    expect(grammarTip('ami', 'le ami', 'ami')?.title).toBe("Antes de vogal, o artigo encurta: l'ami")
    expect(errorKind('où', 'ou', 'où')).toBe('accent')
    expect(errorKind('toujours', 'toujour', 'toujours')).toBe('spelling')
    expect(errorKind('maison', 'jour', 'maison')).toBe('word')
    expect(topicOfMistake('conjugation', 'avoir', 'ai')).toBe('present-irregular')
  })
  it('takes a synonym of the card in the same form', () => {
    expect(isCardSynonym(sense('aimer'), 'adore', 'aime')).toBe(true)
    expect(isCardSynonym(sense('aimer'), 'déteste', 'aime')).toBe(false)
  })
})

describe('the French dictionary', () => {
  const dict = new FrenchDictionary()
  it('finds the words of the course by any form and behind a short word', () => {
    expect(dict.resolve('habitent')).toEqual(['habiter'])
    expect(dict.resolve("J'habite")).toEqual(['habiter'])
    expect(dict.resolve("l’homme")).toEqual(['homme'])
    expect(dict.resolve('nouvelle')).toEqual(['nouveau'])
    expect(dict.resolve("aujourd'hui")).toEqual(["aujourd'hui"])
    expect(dict.resolve('xyz')).toEqual([])
    expect(dict.search('tres')[0]).toBe('très')
  })
  it('makes the blank of a sentence', () => {
    expect(makeGap("J'habite à Lyon.", 'habiter')).toEqual({ text: "J'____ à Lyon.", answer: 'habite' })
    expect(makeGap("Il fait beau aujourd'hui.", "aujourd'hui")).toEqual({ text: 'Il fait beau ____.', answer: "aujourd'hui" })
  })
})

describe('the manual in French', () => {
  it('changes only words that the manual really has', () => {
    for (const [id, edits] of Object.entries(FRENCH_EDITS)) for (const [from] of edits) expect(source.includes(from), `${id}: ${from}`).toBe(true)
  })
  it('never speaks of the English trip', () => {
    const lines = MANUAL.flatMap((g) => g.topics).flatMap((t) => [t.title, ...t.bullets, ...(t.sections ?? []).flatMap((s) => s.bullets)])
    expect(lines.filter((l) => /inglês|Nova York|Tio Sam|Who am I|Rio de Janeiro|Noronha|Manaus/.test(l))).toEqual([])
  })
})
