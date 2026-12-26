import { describe, expect, it, vi } from 'vitest'

// The language is read once, when language.ts loads.
vi.hoisted(() => {
  const store: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'fr' }
  globalThis.localStorage = { getItem: (k: string) => store[k] ?? null, setItem: () => {}, removeItem: () => {} } as unknown as Storage
})

import topicsSource from '../../manual/topics.ts?raw'
import { phases } from '../index.ts'
import { FRENCH_ANCHORS } from './anchorsA1.ts'
import { frenchIpa } from './ipa.ts'
import { frenchDictionary, frenchGender, loadFrenchData, pickFrenchLemma } from '../../dictionary/french.ts'
import { makeGap, senseOfEntry } from '../../explorer/explorer.ts'
import { newSkeleton, withPos } from '../../explorer/skeleton.ts'
import { analyzeText } from '../../detour/analyze.ts'
import { GENRES, tokenize } from '../../radio/radio.ts'
import { decodeDuel, encodeDuel, isDuelOfCourse, makeDuelQuestions } from '../../duel/duel.ts'
import { appInvite, caravanInvite } from '../../duel/caravan.ts'
import { postcardCard } from '../../share/cards.ts'
import { dictationPacks, dictationPackSlug } from '../../dictation/packs.ts'
import { FEATURE_VOUCHERS } from '../../game/vouchers.ts'
import { crownTests, platinumGroups } from '../../game/crowns.ts'
import { featuresInOrder, nextFeature, tripState } from '../../game/features.ts'
import { routeCities } from '../../game/route.ts'
import { ERROR_KINDS, topicOfMistake } from '../../study/errorKind.ts'
import { grammarBoosts, formMistakes } from '../../workshop/grammarBoost.ts'
import { ownRound, ownSentences } from '../../workshop/ownSentences.ts'
import { usesWord } from '../../workshop/workshop.ts'
import { MANUAL } from '../../manual/topics.ts'
import { FRENCH_EDITS } from '../../manual/french.ts'
import type { ExplorerEntry } from '../../db/db.ts'
import { synonymPt } from '../wordPt.ts'

// A slice of the offline dictionary, with the entries that make these words tricky.
loadFrenchData({
  v: 1,
  synsets: [['n', 'Nom.', '', []], ['v', 'Verbe.', '', []], ['a', 'Adjectif.', '', []]],
  lemmas: { tournesol: [0], grignoter: [1], écureuil: [0], abeille: [0], belle: [2], beau: [2], vacances: [0], ruche: [0], rucher: [1], pendule: [0], dalle: [0] },
  forms: { belle: ['beau'], abeilles: 'abeille', grignotait: 'grignoter', tournesols: 'tournesol', écureuils: 'écureuil' },
  pt: { tournesol: 'girassol' },
  feminine: ['abeille', 'ruche', 'pendule', 'dalle'],
})

const a1 = phases.filter((p) => p.cefr === 'A1').flatMap((p) => p.senses)
const plain = (s: string) => s.toLowerCase().replace(/œ/g, 'oe').normalize('NFD').replace(/[\u0300-\u036f]/g, '')

describe('anchors', () => {
  it('has one for each of the 600 A1 words, starting with the word', () => {
    expect(Object.keys(FRENCH_ANCHORS).sort()).toEqual(a1.map((s) => s.id).sort())
    for (const s of a1) expect(plain(FRENCH_ANCHORS[s.id]).startsWith(plain(s.lemma)), s.id).toBe(true)
  })
})

describe('own words (Diário)', () => {
  it('finds the word in a sentence, whatever its form', () => {
    expect(makeGap("Hier, j'ai mangé une pomme.", 'manger')?.answer).toBe('mangé')
    expect(makeGap("J'habite à Lyon.", 'habiter')).toEqual({ text: "J'____ à Lyon.", answer: 'habite' })
    expect(makeGap('Les chevaux courent vite.', 'cheval')?.answer).toBe('chevaux')
    expect(makeGap('Cette histoire me fait peur.', 'faire peur')?.answer).toBe('fait peur')
    expect(makeGap("Il fait beau aujourd'hui.", 'pluie')).toBeNull()
  })

  it('suggests the gender of a noun and gives every word its IPA', () => {
    // From the course, from the offline dictionary, from the ending.
    expect(['maison', 'abeille', 'écureuil', 'gravitation', 'covoiturage'].map(frenchGender)).toEqual(['f', 'f', 'm', 'f', 'm'])
    const base = newSkeleton('abeille', '', [], 'US')
    expect(withPos(base, 'noun').gender).toBe('f')
    expect(withPos(base, 'verb').forms).toBeUndefined()
    const custom = { lemma: 'tournesol', pos: 'noun', gender: 'm', definition: 'Une fleur.', translationPt: 'girassol', sentences: [] }
    const sense = senseOfEntry({ id: 1, word: 'tournesol', status: 'ready', custom } as unknown as ExplorerEntry)!
    expect(sense.ipaUS).toBe(frenchIpa('tournesol', 'france'))
    expect(sense.ipaUK).toBe(frenchIpa('tournesol', 'quebec'))
    expect(sense.gender).toBe('m')
  })

  it('translates a synonym with the offline dictionary', () => {
    expect(synonymPt('tournesol', 'noun')).toBe('girassol')
  })
})

describe('Passeio', () => {
  it('suggests the base form of the words of a text, without the little words', () => {
    const analysis = analyzeText("Les écureuils grignotaient ? Non ! L'écureuil grignotait des tournesols. « Où sont les abeilles ? » Pierre aime-t-il ça ?", {
      resolve: (w) => frenchDictionary().resolve(w), lightOf: () => undefined, routeSenseOf: () => undefined,
    })
    const lemmas = analysis.candidates.map((w) => w.lemma)
    expect(lemmas).toEqual(expect.arrayContaining(['écureuil', 'grignoter', 'tournesol', 'abeille', 'aimer']))
    for (const little of ['le', "l'", 'être', 'non', 'des', 'où']) expect(lemmas).not.toContain(little)
    expect(analysis.candidates.find((w) => w.lemma === 'grignoter')?.posHint).toBe('v')
    expect(analysis.candidates.find((w) => w.lemma === 'abeille')?.sentence).toBe('« Où sont les abeilles ? »')
  })

  it('keeps words that only look like a plural or a form', () => {
    const lemma = (w: string) => pickFrenchLemma(w, frenchDictionary().resolve(w))
    expect(lemma('maisons')).toBe('maison')
    expect(lemma('vacances')).toBe('vacances')
    expect(lemma('belle')).toBe('beau')
    expect(lemma("l'abeille")).toBe('abeille')
    expect(lemma('donne-moi')).toBe('donner')
  })
})

describe('Rádio', () => {
  it('has the genres of the French-speaking countries, with one icon each', () => {
    expect(new Set(GENRES.map((g) => g.icon)).size).toBe(GENRES.length)
    expect(new Set(GENRES.map((g) => g.id)).size).toBe(GENRES.length)
    expect(GENRES.map((g) => g.id)).toEqual(expect.arrayContaining(['chanson', 'zouk', 'rai', 'other']))
  })

  it('keeps accents inside the words and takes the short word apart', () => {
    expect(tokenize("J'espère qu'été reviendra").map((t) => t.text)).toEqual(["J'", 'espère', "qu'", 'été', 'reviendra'])
  })
})

describe('Duelo and invites', () => {
  const studied = new Set(a1.slice(0, 60).map((s) => s.id))

  it('asks with four different options, the answer among them', () => {
    for (let n = 0; n < 30; n++) {
      const questions = makeDuelQuestions(studied, phases)!
      expect(questions).toHaveLength(10)
      for (const q of questions) {
        const sense = a1.find((s) => s.id === q.senseId)!
        expect(new Set(q.options.map((o) => o.toLowerCase())).size, q.senseId).toBe(4)
        expect(q.options).toContain(sense.examples[q.example].answer)
      }
    }
  })

  it('knows a duel of the other course', () => {
    const duel = { id: 'x', from: 'Ana', score: 7, questions: makeDuelQuestions(studied, phases)! }
    expect(isDuelOfCourse(decodeDuel(encodeDuel(duel))!)).toBe(true)
    expect(isDuelOfCourse({ ...duel, questions: [{ senseId: 'en:go:v:1', example: 0, options: [] }] })).toBe(false)
  })

  it('talks about French and Paris', () => {
    const texts = [caravanInvite('x'), appInvite('x'), postcardCard({ name: 'Olinda', icon: '🎭', landmark: 'x', number: 3 }).text]
    for (const t of texts) {
      expect(t).toContain('francês')
      expect(t).not.toMatch(/inglês|Nova York/)
    }
  })
})

describe('Reforço sob medida', () => {
  it('finds the Gramática topic of each mistake', () => {
    expect(topicOfMistake('conjugation', 'parler', 'parle')).toBe('present')
    expect(topicOfMistake('conjugation', 'avoir', 'ai')).toBe('present-irregular')
    expect(topicOfMistake('conjugation', 'manger', 'mangé')).toBe('passe-compose')
    expect(topicOfMistake('conjugation', 'manger', 'manger')).toBe('futur-proche')
    expect(topicOfMistake('agreement', 'petit', 'petite')).toBe('adjectives')
    expect(topicOfMistake('agreement', 'petit', 'petits')).toBe('plural')
    expect(topicOfMistake('accent', 'où', 'ou')).toBeUndefined()
    expect(ERROR_KINDS.accent.form).toBe(true)
  })

  it('suggests one round per topic, with the sentences of the cards', () => {
    const now = new Date('2026-12-25T12:00:00Z')
    const verb = a1.find((s) => s.examples.some((e) => topicOfMistake('conjugation', s.lemma, e.answer) === 'present-irregular') && s.pos === 'verb')!
    const example = verb.examples.find((e) => topicOfMistake('conjugation', verb.lemma, e.answer) === 'present-irregular')!
    const reviews = [1, 1, 2, 2, 3].map((d) => ({ at: new Date(+now - d * 86400000), errorKind: 'conjugation' as const, correct: false, exam: false, senseId: verb.id, expected: example.answer }))
    expect(grammarBoosts(formMistakes(reviews, []), [], now)).toEqual([{ kind: 'conjugation', topic: 'present-irregular', count: 5 }])
    const sentences = ownSentences('conjugation', [verb.id], new Map(a1.map((s) => [s.id, s])), 'present-irregular')
    expect(sentences.length).toBeGreaterThan(0)
    const round = ownRound('conjugation', sentences, Math.random, 'present-irregular')
    expect(round).toHaveLength(10)
    expect(round.every((q) => q.text.includes('____'))).toBe(true)
  })

  it('accepts accents in the own sentence', () => {
    expect(usesWord('Je dors dans la forêt.', ['forêt'])).toBe(true)
    expect(usesWord('Je dors sur la plage.', ['forêt'])).toBe(false)
  })
})

describe('shop, crowns and panel', () => {
  it('sells three themed dictations of 20 sentences', () => {
    expect(dictationPacks.map((p) => p.id)).toEqual(['fr:dict:airport', 'fr:dict:restaurant', 'fr:dict:hotel'])
    expect(dictationPacks.map(dictationPackSlug)).toEqual(['airport', 'restaurant', 'hotel'])
    for (const p of dictationPacks) {
      expect(p.sentences).toHaveLength(20)
      for (const s of p.sentences) expect(s.text + s.pt).not.toMatch(/[0-9"“”«»]/)
    }
    expect(new Set(dictationPacks.flatMap((p) => p.sentences.map((s) => s.text))).size).toBe(60)
  })

  it('counts the Qui suis-je ?: its voucher, its six decks in the crowns and the part of the panel', () => {
    expect(FEATURE_VOUCHERS.map((v) => v.feature)).toEqual(['radio', 'whoami'])
    const tests = crownTests({ route: routeCities(), attempts: [], lessons: [], packs: [] })
    expect(tests.filter((t) => t.id.startsWith('whoami-deck:'))).toHaveLength(6)
    expect(platinumGroups(tests, []).find((g) => g.id === 'whoami')?.name).toBe('Baralhos do Qui suis-je ?')
    const trip = tripState([], 'zero')
    trip.beaten = new Set(featuresInOrder().map((f) => f.opens).filter((m) => m !== 'customs:B1'))
    expect(nextFeature(trip)?.name).toBe('Qui suis-je ?')
  })
})

describe('manual', () => {
  it('changes only words that the manual really has', () => {
    for (const [id, edits] of Object.entries(FRENCH_EDITS)) for (const [from] of edits) expect(topicsSource.includes(from), `${id}: ${from}`).toBe(true)
  })

  it('never says inglês nor the English name of the 🕵️ game', () => {
    const topics = MANUAL.flatMap((g) => g.topics)
    const found = topics.flatMap((t) => [...t.bullets, ...(t.sections ?? []).flatMap((s) => s.bullets)].filter((b) => /inglês|espanhol|Nova York|Tio Sam|Who am I|Em preparo/.test(b)).map((b) => `${t.id}: ${b}`))
    expect(found).toEqual([])
  })
})
