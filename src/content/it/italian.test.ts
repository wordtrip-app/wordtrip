import { describe, expect, it, vi } from 'vitest'

// The Italian course runs in developer mode with the language switched, so the saved choice has to be
// there before any module reads it.
vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'it' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { DB_NAME } from '../../db/db.ts'
import { italianDictionary } from '../../dictionary/italian.ts'
import { makeGap } from '../../explorer/explorer.ts'
import { makeBossQuestions, MOTORHOME_UPGRADES, senseOfLine, talkSenseIds } from '../../game/boss.ts'
import { featuresOpenedBy, tripState } from '../../game/features.ts'
import { openTeams } from '../../game/traveler.ts'
import { COURSE, ONE_ACCENT } from '../../language.ts'
import { ITALIAN_EDITS } from '../../manual/italian.ts'
import { MANUAL } from '../../manual/topics.ts'
import source from '../../manual/topics.ts?raw'
import { checkAnswer } from '../../study/answer.ts'
import { errorKind, topicOfMistake } from '../../study/errorKind.ts'
import { grammarTip } from '../../study/grammarTip.ts'
import { blankOptions, blankStarts, passageVerses, ptWithBlanks, verseNumbers } from '../../study/passage.ts'
import { distractors } from '../../study/session.ts'
import { isCardSynonym } from '../../study/synonym.ts'
import { countryOf } from '../countries.ts'
import { allCities } from '../en/journey.ts'
import { packs as englishPacks } from '../en/packs/index.ts'
import { englishIpa, englishParts } from '../es/english.ts'
import { spanishCities } from '../es/journey.ts'
import { frenchCities } from '../fr/journey.ts'
import { allSenses, cities, packs, phases, wildcards } from '../index.ts'
import { CUSTOMS_OFFICERS, FINAL_BOSS, STORIES } from '../stories.ts'
import type { Dialogue } from '../types.ts'
import { startOf, startsAfter } from './elision.ts'
import { italianRows } from './formRows.ts'
import { inItalianSlot, italianPlural, italianSlot, rememberGender, theOf, thePlural, verbAndRest, withArticle } from './forms.ts'
import { italianIpa } from './ipa.ts'
import { conjugate } from './verbs.ts'

const senses = phases.flatMap((p) => p.senses)
const sense = (lemma: string) => senses.find((s) => s.lemma === lemma)!

// Nouns of the next cities, for the rules of the answer.
for (const [noun, gender] of [['nonno', 'm'], ['cassa', 'f'], ['mattina', 'f'], ['città', 'f'], ['studente', 'm'], ['amica', 'f'], ['zio', 'm']] as const) rememberGender(noun, gender)

describe('the Italian course', () => {
  it('serves only Italian content, in a database of its own', () => {
    expect(DB_NAME).toBe('wordtrip-it-dev')
    expect(allSenses().every((s) => s.id.startsWith('it:'))).toBe(true)
    expect(wildcards.every((c) => c.id.startsWith('it:'))).toBe(true)
  })
  it('has one accent only, in both slots', () => {
    expect(ONE_ACCENT).toBe(true)
    expect(COURSE.accents.UK).toEqual(COURSE.accents.US)
    expect(senses.every((s) => s.ipaUS === s.ipaUK)).toBe(true)
  })
  it('plans 80 cities in legs of the English size, none of them on the other routes', () => {
    expect(cities.map((c) => c.number)).toEqual(Array.from({ length: 80 }, (_, i) => i + 1))
    expect(['A1', 'A2', 'B1', 'B2'].map((l) => cities.filter((c) => c.cefr === l).length)).toEqual([12, 12, 26, 30])
    const others = new Set([allCities, spanishCities, frenchCities].flatMap((list) => list.slice(1).map((c) => c.name)))
    expect(cities.slice(1).filter((c) => others.has(c.name))).toEqual([])
    expect(new Set(cities.map((c) => c.name)).size).toBe(80)
  })
  it('goes place by place, comes back only to Italy, and crosses a border at the Aduanas of A1, A2 and B1', () => {
    const places = cities.map((c) => (c.cefr === 'A1' ? 'Brasil' : c.region))
    const visits = places.filter((c, i, all) => c !== all[i - 1])
    // San Marino and the Vatican are countries inside Italy, so the trip leaves it twice and returns.
    expect(visits.slice(visits.indexOf('Itália'))).toEqual(['Itália', 'San Marino', 'Itália', 'Vaticano', 'Itália'])
    expect(visits.filter((c, i, all) => all.indexOf(c) !== i)).toEqual(['Itália', 'Itália'])
    for (const last of [11, 23, 49]) expect(places[last]).not.toBe(places[last + 1])
    // Outside Brazil, every place has a flag, never the default one.
    expect(cities.filter((c) => c.cefr !== 'A1' && countryOf(c) === 'US')).toEqual([])
  })
  it('has 50 senses, a boss and a curiosity in every city that is out', () => {
    expect(cities.filter((c) => c.available).map((c) => c.phaseId)).toEqual(phases.map((p) => p.id))
    for (const p of phases) {
      expect(p.senses).toHaveLength(50)
      expect(STORIES[p.id].boss.name).toBeTruthy()
      expect(STORIES[p.id].curiosity.it).toBeTruthy()
    }
    expect(new Set(senses.map((s) => s.id)).size).toBe(senses.length)
    expect(new Set(Object.values(CUSTOMS_OFFICERS).map((o) => o.name)).size).toBe(4)
    expect(FINAL_BOSS.name).toContain('Dante')
    expect(MOTORHOME_UPGRADES).toHaveLength(4)
  })
  it('opens the map without the CNH, and the parts with the bosses', () => {
    expect(tripState([], 'zero').license).toBe(true)
    expect(featuresOpenedBy('it:a1:02').map((f) => f.id)).toEqual(['workshop'])
    expect(featuresOpenedBy('it:a1:03').map((f) => f.id)).toEqual([])
    expect(openTeams(['it'])).toEqual(['it'])
  })
  it('asks 20 questions in the boss of the first city', () => {
    expect(makeBossQuestions(phases[0].senses, 20)).toHaveLength(20)
  })
})

describe('Italian cards', () => {
  const tokens = (t: string) => t.toLowerCase().replace(/’/g, "'").split(/[^\p{L}_'-]+|(?<=')/u).filter(Boolean)
  it.each(senses.map((s) => [s.id, s] as const))('%s', (_id, s) => {
    for (const field of [s.definition, s.definitionPt, s.translationPt, s.english, s.ipaUS]) expect(field).toBeTruthy()
    // Missing one? Run scripts/build-english-ipa.mjs.
    expect(englishIpa(s.english!).split(', '), 'IPA of the English word').toHaveLength(englishParts(s.english!).length)
    if (s.pos === 'noun') expect(s.gender).toBeTruthy()
    // Every verb and its synonyms conjugate, so a synonym typed in the sentence's form is accepted.
    if (s.pos === 'verb') for (const v of [s.lemma, ...s.synonyms]) expect(conjugate(v), v).not.toBeNull()
    // The fold is short: the lead and at most one block, whose bold words close.
    expect(s.explanation!.lead).toBeTruthy()
    expect(s.explanation!.blocks.length).toBeLessThanOrEqual(1)
    const { lead, blocks } = s.explanation!
    for (const text of [lead, ...blocks.flatMap((b) => [b.text, ...b.rows.map(([shown]) => shown)])]) expect(text.split('**').length % 2, text).toBe(1)
    expect(new Set(s.examples.map((e) => e.text)).size).toBeGreaterThanOrEqual(3)
    const defined = tokens(s.definition)
    expect(defined, 'the definition gives the word away').not.toContain(s.lemma)
    for (const e of s.examples) {
      expect(e.text.split('____')).toHaveLength(2)
      expect(e.pt).toBeTruthy()
      const a = e.answer.toLowerCase()
      expect(tokens(e.text), `"${e.text}" gives the answer away`).not.toContain(a)
      expect(a === s.lemma.toLowerCase() || italianSlot(s.lemma, a) !== null, `${e.answer} is a form of ${s.lemma}`).toBe(true)
      expect(defined, `the definition gives "${a}" away`).not.toContain(a)
      const options = distractors(s, allSenses(), Math.random, e)
      expect(new Set([...options.map((w) => w.toLowerCase()), a]).size).toBe(4)
      // "l'____" would tell the only word with a vowel: the options ask for the same article.
      const starts = startsAfter(e.text.split('____')[0], s.pos === 'verb')
      if (starts) for (const w of [...options, a]) expect(starts, `${e.text}: ${w}`).toContain(startOf(w))
    }
  })
})

describe('Italian shop packs', () => {
  const all = packs.flatMap((p) => p.senses)
  const words = all.filter((s) => s.kind !== 'passage')
  const passages = all.filter((s) => s.kind === 'passage')
  const tokens = (t: string) => t.toLowerCase().replace(/’/g, "'").split(/[^\p{L}_'-]+|(?<=')/u).filter(Boolean)

  it('has packs of 30 words, with the slug, shelf and theme of an English pack', () => {
    for (const p of packs) {
      const english = englishPacks.find((e) => e.id.replace('en:', 'it:') === p.id)
      expect(english, p.id).toBeTruthy()
      expect([p.shelf, p.theme, p.icon], p.id).toEqual([english!.shelf, english!.theme, english!.icon])
      expect(p.senses, p.id).toHaveLength(30)
      expect(p.devOnly, p.id).toBe(true)
      for (const text of [p.title, p.subtitle, p.about, p.souvenir.icon, p.souvenir.name, p.boss.icon, p.boss.name, p.boss.about]) expect(text, p.id).toBeTruthy()
      expect(`${p.about} ${p.boss.about}`, p.id).not.toMatch(/inglês|espanhol/)
    }
    expect(new Set(packs.map((p) => p.id)).size).toBe(packs.length)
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
    // One sentence of its own, and three more when the card is also in a wildcard challenge.
    expect(s.examples).toHaveLength(wildcards.some((c) => c.fromRoute.some((r) => r.id === s.id)) ? 4 : 1)
    const [e] = s.examples
    expect(e.text.split('____')).toHaveLength(2)
    expect(e.text).not.toMatch(/\d/)
    expect(e.pt).toBeTruthy()
    const answer = e.answer.toLowerCase()
    expect(answer === s.lemma.toLowerCase() || italianSlot(s.lemma, answer) !== null, `${e.answer} is a form of ${s.lemma}`).toBe(true)
    for (const text of [s.definition, e.text]) expect(tokens(text).filter((w) => w === s.lemma.toLowerCase() || w === answer), text).toEqual([])
    const wrong = distractors(s, allSenses(), Math.random, e).map((w) => w.toLowerCase())
    expect(new Set([...wrong, answer]).size).toBe(4)
    const starts = startsAfter(e.text.split('____')[0], s.pos === 'verb' || verbAndRest(s.lemma) !== null)
    if (starts) for (const w of [...wrong, answer]) expect(starts, `${e.text}: ${w}`).toContain(startOf(w))
  })
  it.each(all.map((s) => [s.id, s] as const))('explains %s, briefly', (_id, s) => {
    const { lead, blocks } = s.explanation!
    expect(lead).toBeTruthy()
    expect(blocks.length).toBeLessThanOrEqual(1)
    for (const { title, text, rows } of blocks) {
      expect(title && text).toBeTruthy()
      expect(rows.length).toBeGreaterThanOrEqual(1)
    }
    for (const text of [lead, ...blocks.flatMap((b) => [b.title, b.text, ...b.rows.map(([italian]) => italian)])]) {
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
    if (s.pos === 'verb') expect(conjugate(s.lemma)).not.toBeNull()
    const [fresh] = p.blanks
    expect(fresh.isNew).toBe(true)
    const answer = fresh.answer.toLowerCase()
    expect(answer === s.lemma.toLowerCase() || italianSlot(s.lemma, answer) !== null, `${answer} is a form of ${s.lemma}`).toBe(true)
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
    expect(['capolinea', 'capofamiglia', 'vagone letto', 'cane poliziotto', 'buono pasto', 'uovo di Pasqua', 'sopracciglio', 'cavatappi', 'infradito'].map((w) => italianPlural(w)))
      .toEqual(['capolinea', 'capifamiglia', 'vagoni letto', 'cani poliziotto', 'buoni pasto', 'uova di Pasqua', 'sopracciglia', 'cavatappi', 'infradito'])
  })
})

describe('Italian phrases', () => {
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
    expect(s.explanation!.lead.split('**').length % 2).toBe(1)
  })
})

describe('Italian conversations', () => {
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
  it('sends the noun of a missed line to review, not the verb with the same form', () => {
    const asmara = phases.find((p) => p.id === 'it:b1:02')!
    const line = asmara.bossTalks!.flatMap((d) => d.turns).find((t) => t.answer === 'influenza')!
    expect(senseOfLine(asmara, line)?.id).toBe('it:influenza:n:1')
  })
  it.each(talkative.map((p) => [p.city, p] as const))('%s asks no word in two boss conversations', (_city, p) => {
    const asked = p.bossTalks!.flatMap((d) => talkSenseIds(p, d))
    expect(asked.filter((id, i) => asked.indexOf(id) !== i)).toEqual([])
  })
  it('gives every conversation an id of its own', () => {
    const ids = talkative.flatMap((p) => p.dialogues!.map((d) => d.id))
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('Italian verbs and forms', () => {
  it('conjugates regular verbs, keeping the sound of the stem', () => {
    expect(conjugate('parlare')!.presente).toEqual(['parlo', 'parli', 'parla', 'parliamo', 'parlate', 'parlano'])
    expect(conjugate('mangiare')!.presente).toEqual(['mangio', 'mangi', 'mangia', 'mangiamo', 'mangiate', 'mangiano'])
    expect(conjugate('mangiare')!.futuro[0]).toBe('mangerò')
    expect(conjugate('cercare')!.presente[1]).toBe('cerchi')
    expect(conjugate('cercare')!.futuro[0]).toBe('cercherò')
    expect(conjugate('capire')!.presente).toEqual(['capisco', 'capisci', 'capisce', 'capiamo', 'capite', 'capiscono'])
    expect(conjugate('partire')!.presente[0]).toBe('parto')
    expect(conjugate('parlare')!.imperativo).toContain('parla')
    expect(conjugate('parlare')!.irregular).toBe(false)
  })
  it('conjugates irregular ones', () => {
    expect(conjugate('essere')!.presente).toEqual(['sono', 'sei', 'è', 'siamo', 'siete', 'sono'])
    expect(conjugate('avere')!.presente).toEqual(['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'])
    expect(conjugate('andare')!.presente).toEqual(['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'])
    expect(conjugate('venire')!.futuro[0]).toBe('verrò')
    expect(conjugate('fare')!.imperfetto[0]).toBe('facevo')
    expect(conjugate('dire')!.participio).toBe('detto')
    expect(conjugate('potere')!.condizionale[0]).toBe('potrei')
    expect(conjugate('dovere')!.presente[0]).toBe('devo')
    expect(conjugate('sapere')!.congiuntivo[0]).toBe('sappia')
    expect(['parlare', 'fare', 'essere', 'finire'].map((v) => conjugate(v)!.congiuntivoImperfetto[0])).toEqual(['parlassi', 'facessi', 'fossi', 'finissi'])
    expect(conjugate('opporsi')!.presente).toEqual(['oppongo', 'opponi', 'oppone', 'opponiamo', 'opponete', 'oppongono'])
    expect(conjugate('stare')!.congiuntivoImperfetto).toEqual(['stessi', 'stessi', 'stesse', 'stessimo', 'steste', 'stessero'])
    expect(conjugate('tradurre')!.presente).toEqual(['traduco', 'traduci', 'traduce', 'traduciamo', 'traducete', 'traducono'])
    expect([conjugate('proporre')!.imperfetto[0], conjugate('proporre')!.gerundio, conjugate('produrre')!.futuro[0]]).toEqual(['proponevo', 'proponendo', 'produrrò'])
    expect([conjugate('ottenere')!.futuro[0], conjugate('ottenere')!.participio, conjugate('rimanere')!.congiuntivo[0]]).toEqual(['otterrò', 'ottenuto', 'rimanga'])
    expect(conjugate('inventato')).toBeNull()
  })
  it('finds and builds forms', () => {
    expect(italianSlot('andare', 'andate')).toBe('it:v:presente:4')
    expect(italianSlot('andare', 'andati')).toBe('it:v:participio:mp')
    expect(italianSlot('nuovo', 'nuove')).toBe('it:a:fp')
    expect(italianSlot('buono', 'buon')).toBe('it:a:short')
    expect(inItalianSlot('venire', 'it:v:participio:fs')).toBe('venuta')
    expect(inItalianSlot('avere fame', 'it:v:presente:0')).toBe('ho fame')
  })
  it('builds plurals and picks the article', () => {
    expect((['casa', 'libro', 'giornale', 'città', 'amica', 'amico', 'zio', 'uomo', 'mano', 'arancia', 'banco', 'problema', 'bar'] as const).map((w) => italianPlural(w, w === 'problema' ? 'm' : undefined)))
      .toEqual(['case', 'libri', 'giornali', 'città', 'amiche', 'amici', 'zii', 'uomini', 'mani', 'arance', 'banchi', 'problemi', 'bar'])
    expect([theOf('libro', 'm'), theOf('zaino', 'm'), theOf('studente', 'm'), theOf('amico', 'm'), theOf('amica', 'f'), theOf('casa', 'f')]).toEqual(['il libro', 'lo zaino', 'lo studente', "l'amico", "l'amica", 'la casa'])
    expect([withArticle('amico', 'm'), withArticle('amica', 'f'), withArticle('zaino', 'm'), withArticle('casa', 'f')]).toEqual(['un amico', "un'amica", 'uno zaino', 'una casa'])
    expect([thePlural('amico', 'm'), thePlural('libro', 'm'), thePlural('casa', 'f'), thePlural('uovo', 'm')]).toEqual(['gli amici', 'i libri', 'le case', 'le uova'])
  })
  it('shows the articles and the plural of a noun, and the pronoun of a reflexive verb', () => {
    expect(italianRows(sense('amico'))!.rows).toEqual([['Singular', 'un amico'], ['Com "o, a"', "l'amico"], ['Plural', 'gli amici']])
    expect(italianRows(sense('casa'))!.rows[1]).toEqual(['Com "o, a"', 'la casa'])
    expect(italianRows(sense('chiamarsi'))!.rows.map(([, f]) => f)).toEqual(['mi chiamo', 'ti chiami', 'si chiama', 'ci chiamiamo', 'vi chiamate', 'si chiamano'])
    expect(italianRows(sense('andare'))!.more![0]).toEqual(['Passado', 'sono andato'])
    expect(italianRows(sense('grande'))!.rows[0]).toEqual(['Singular', 'grande'])
  })
})

describe('Italian IPA', () => {
  it.each([
    ['casa', 'ˈkaza'], ['donna', 'ˈdɔnna'], ['famiglia', 'faˈmiʎʎa'], ['ragno', 'ˈraɲɲo'], ['città', 'tʃitˈta'], ['perché', 'perˈke'], ['uomo', 'ˈwɔmo'], ['parlano', 'ˈparlano'], ['oggi', 'ˈɔddʒi'],
  ])('%s', (word, ipa) => expect(italianIpa(word)).toBe(ipa))
})

describe('Italian answers', () => {
  it.each([
    // The accent only: Quase.
    ['citta', 'città', 'typo'], ["citta'", 'città', 'typo'], ['perchè', 'perché', 'typo'], ['piu', 'più', 'typo'], ["e'", 'è', 'typo'],
    // Another word, or another form of the verb: a mistake.
    ['e', 'è', 'wrong'], ['la', 'là', 'wrong'], ['parlo', 'parlò', 'wrong'],
    // The double letter, forgotten: Quase, unless it makes another word.
    ['matina', 'mattina', 'typo'], ['bela', 'bella', 'typo'], ['abiamo', 'abbiamo', 'typo'], ['nono', 'nonno', 'wrong'], ['casa', 'cassa', 'wrong'], ['cassa', 'casa', 'wrong'], ['sono', 'sonno', 'wrong'], ['vedremo', 'vedremmo', 'wrong'],
    ['cassa', 'cosa', 'wrong'], ['mattinna', 'mattina', 'wrong'],
    // The apostrophe.
    ['l’', "l'", 'correct'], ['l', "l'", 'correct'], ['lo', "l'", 'typo'], ['po', "po'", 'typo'], ['pò', "po'", 'typo'], ['dove', "dov'", 'typo'],
    // The article typed with the noun.
    ['la casa', 'casa', 'correct'], ['una casa', 'casa', 'correct'], ['le case', 'case', 'correct'], ['il casa', 'casa', 'wrong'], ["l' amica", 'amica', 'correct'], ["un'amica", 'amica', 'correct'],
    ['un amica', 'amica', 'typo'], ['il studente', 'studente', 'typo'], ['lo studente', 'studente', 'correct'], ['la città', 'città', 'correct'], ['la citta', 'città', 'typo'], ['il zio', 'zio', 'typo'], ['la zio', 'zio', 'wrong'],
  ] as const)('%s for %s: %s', (typed, expected, check) => expect(checkAnswer(typed, expected)).toBe(check))

  it('names the mistake and explains it, with the Gramática topic that trains it', () => {
    expect(errorKind('avere', 'ha', 'ho')).toBe('conjugation')
    expect(grammarTip('avere', 'ha', 'ho')?.title).toBe('Presente, com io: avere → ho')
    expect(errorKind('nuovo', 'nuovo', 'nuova')).toBe('agreement')
    expect(errorKind('casa', 'il casa', 'casa')).toBe('agreement')
    expect(grammarTip('casa', 'il casa', 'casa')?.title).toBe('casa é feminino: una casa, la casa')
    expect(grammarTip('studente', 'il studente', 'studente')?.title).toBe('studente é masculino: uno studente, lo studente')
    expect(errorKind('sempre', 'sempe', 'sempre')).toBe('spelling')
    expect(errorKind('casa', 'giorno', 'casa')).toBe('word')
    const topics = [
      ['conjugation', 'avere', 'ho', 'presente-irregolare'], ['conjugation', 'parlare', 'parlo', 'presente'], ['conjugation', 'parlare', 'parlavo', 'imperfetto'], ['conjugation', 'parlare', 'parlerò', 'futuro'],
      ['conjugation', 'parlare', 'parlerei', 'condizionale'], ['conjugation', 'parlare', 'parlassi', 'congiuntivo-imperfetto'], ['conjugation', 'parlare', 'parlando', 'stare-gerundio'],
      ['conjugation', 'fare', 'fatto', 'passato-prossimo'], ['conjugation', 'andare', 'andata', 'passato-prossimo-essere'], ['conjugation', 'fare finta', 'fatto finta', 'passato-prossimo'],
      ['agreement', 'nuovo', 'nuova', 'adjectives'], ['agreement', 'casa', 'case', 'plural'], ['agreement', 'casa', 'casa', 'gender'],
    ] as const
    for (const [kind, lemma, expected, topic] of topics) expect(topicOfMistake(kind, lemma, expected), expected).toBe(topic)
    expect(topicOfMistake('accent', 'città', 'città')).toBeUndefined()
  })
  it('takes a synonym of the card in the same form', () => {
    expect(isCardSynonym(sense('avere'), 'possiedo', 'ho')).toBe(true)
    expect(isCardSynonym(sense('avere'), 'prendo', 'ho')).toBe(false)
  })
})

describe('the Italian dictionary', () => {
  const dict = italianDictionary()
  it('finds the words of the course by any form and behind a short word', () => {
    expect(dict.resolve('Parliamo')).toEqual(['parlare'])
    expect(dict.resolve('l’amico')).toEqual(['amico'])
    expect(dict.resolve("dell'anno")).toEqual(['anno'])
    expect(dict.resolve('vederti')).toEqual(['vedere'])
    expect(dict.resolve('nuove')).toEqual(['nuovo'])
    expect(dict.resolve('xyz')).toEqual([])
    expect(dict.search('perche')).toEqual(['perché'])
  })
  it('makes the blank of a sentence', () => {
    expect(makeGap("L'amico di Sara vive a Lucca.", 'amico')).toEqual({ text: "L'____ di Sara vive a Lucca.", answer: 'amico' })
    expect(makeGap('Oggi mangiamo fuori.', 'mangiare')).toEqual({ text: 'Oggi ____ fuori.', answer: 'mangiamo' })
  })
})

describe('the manual in Italian', () => {
  it('changes only words that the manual really has', () => {
    for (const [id, edits] of Object.entries(ITALIAN_EDITS)) for (const [from] of edits) expect(source.includes(from), `${id}: ${from}`).toBe(true)
  })
  it('never speaks of the English trip', () => {
    const lines = MANUAL.flatMap((g) => g.topics).flatMap((t) => [t.title, ...t.bullets, ...(t.sections ?? []).flatMap((s) => s.bullets)])
    expect(lines.filter((l) => /em inglês|Nova York|Tio Sam|Who am I|Rio de Janeiro|Noronha|Manaus|britânic|colour/.test(l) && !l.includes('a palavra em inglês'))).toEqual([])
  })
})
