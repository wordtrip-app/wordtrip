import { describe, expect, it, vi } from 'vitest'

// The language is read once, when language.ts loads.
vi.hoisted(() => {
  const store: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'it' }
  globalThis.localStorage = { getItem: (k: string) => store[k] ?? null, setItem: () => {}, removeItem: () => {} } as unknown as Storage
})

import topicsSource from '../../manual/topics.ts?raw'
import { phases } from '../index.ts'
import { ITALIAN_ANCHORS } from './anchorsA1.ts'
import { italianIpa } from './ipa.ts'
import { italianDictionary, italianGender, loadItalianData, pickItalianLemma } from '../../dictionary/italian.ts'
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
import { topicOfMistake } from '../../study/errorKind.ts'
import { grammarBoosts, formMistakes } from '../../workshop/grammarBoost.ts'
import { ownRound, ownSentences } from '../../workshop/ownSentences.ts'
import { usesWord } from '../../workshop/workshop.ts'
import { MANUAL } from '../../manual/topics.ts'
import { ITALIAN_EDITS } from '../../manual/italian.ts'
import type { ExplorerEntry } from '../../db/db.ts'
import { synonymPt } from '../wordPt.ts'

// A slice of the offline dictionary, with the entries that make these words tricky.
loadItalianData({
  v: 1,
  synsets: [['n', 'Nome.', '', []], ['v', 'Verbo.', '', []], ['a', 'Aggettivo.', '', []]],
  lemmas: { girasole: [0], sgranocchiare: [1], scoiattolo: [0], ghianda: [0], furbo: [2], limone: [0], limonare: [1], ascolto: [0], arnia: [0] },
  forms: { ghiande: 'ghianda', sgranocchiavano: 'sgranocchiare', girasoli: 'girasole', scoiattoli: 'scoiattolo', limoni: ['limonare', 'limone'], sgranocchiando: 'sgranocchiare' },
  pt: { girasole: 'girassol' },
  feminine: ['ghianda', 'arnia'],
})

const a1 = phases.filter((p) => p.cefr === 'A1').flatMap((p) => p.senses)
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

describe('anchors', () => {
  it('has one for each of the 600 A1 words, starting with the word', () => {
    expect(Object.keys(ITALIAN_ANCHORS).sort()).toEqual(a1.map((s) => s.id).sort())
    for (const s of a1) expect(plain(ITALIAN_ANCHORS[s.id]).startsWith(plain(s.lemma)), s.id).toBe(true)
  })
})

describe('own words (Diário)', () => {
  it('finds the word in a sentence, whatever its form', () => {
    expect(makeGap('Ieri ho mangiato una mela.', 'mangiare')?.answer).toBe('mangiato')
    expect(makeGap("L'amico di Marta abita a Lucca.", 'amico')).toEqual({ text: "L'____ di Marta abita a Lucca.", answer: 'amico' })
    expect(makeGap('Gli uomini ridono.', 'uomo')?.answer).toBe('uomini')
    expect(makeGap('Oggi fa bel tempo.', 'pioggia')).toBeNull()
  })

  it('suggests the gender of a noun and gives every word its IPA', () => {
    // From the course, from the offline dictionary, from the ending.
    expect(['mano', 'casa', 'ghianda', 'scoiattolo', 'gravitazione', 'formaggino'].map(italianGender)).toEqual(['f', 'f', 'f', 'm', 'f', 'm'])
    const base = newSkeleton('ghianda', '', [], 'US')
    expect(withPos(base, 'noun').gender).toBe('f')
    expect(withPos(base, 'verb').forms).toBeUndefined()
    const custom = { lemma: 'girasole', pos: 'noun', gender: 'm', definition: 'Un fiore.', translationPt: 'girassol', sentences: [] }
    const sense = senseOfEntry({ id: 1, word: 'girasole', status: 'ready', custom } as unknown as ExplorerEntry)!
    expect(sense.ipaUS).toBe(italianIpa('girasole'))
    expect(sense.ipaUK).toBe(sense.ipaUS)
    expect(sense.gender).toBe('m')
  })

  it('translates a synonym with the offline dictionary', () => {
    expect(synonymPt('girasole', 'noun')).toBe('girassol')
  })
})

describe('Passeio', () => {
  it('suggests the base form of the words of a text, without the little words', () => {
    const analysis = analyzeText("Gli scoiattoli sgranocchiavano? No! Lo scoiattolo guardava i girasoli. «Dove sono le ghiande?» C'è un'arnia nell'albero, dice Pietro.", {
      resolve: (w) => italianDictionary().resolve(w), lightOf: () => undefined, routeSenseOf: () => undefined,
    })
    const lemmas = analysis.candidates.map((w) => w.lemma)
    expect(lemmas).toEqual(expect.arrayContaining(['scoiattolo', 'sgranocchiare', 'girasole', 'ghianda', 'guardare', 'arnia', 'albero']))
    for (const little of ['il', 'lo', 'gli', "un'", 'essere', 'no', 'dove', "c'"]) expect(lemmas).not.toContain(little)
    expect(analysis.candidates.find((w) => w.lemma === 'sgranocchiare')?.posHint).toBe('v')
    expect(analysis.candidates.find((w) => w.lemma === 'ghianda')?.sentence).toBe('«Dove sono le ghiande?»')
  })

  it('finds the base of plurals, feminines and verbs with a pronoun', () => {
    const lemma = (w: string) => pickItalianLemma(w, italianDictionary().resolve(w))
    expect(lemma('case')).toBe('casa')
    expect(lemma('limoni')).toBe('limone')
    expect(lemma('furbe')).toBe('furbo')
    expect(lemma('nuova')).toBe('nuovo')
    expect(lemma("l'arnia")).toBe('arnia')
    expect(lemma('vederti')).toBe('vedere')
    expect(lemma('sgranocchiandolo')).toBe('sgranocchiare')
    expect(lemma('xyzabc')).toBeUndefined()
  })
})

describe('Rádio', () => {
  it('has the genres of Italy, with one icon each', () => {
    expect(new Set(GENRES.map((g) => g.icon)).size).toBe(GENRES.length)
    expect(new Set(GENRES.map((g) => g.id)).size).toBe(GENRES.length)
    expect(GENRES.map((g) => g.id)).toEqual(expect.arrayContaining(['cantautori', 'napoletana', 'opera', 'other']))
  })

  it('keeps accents inside the words and takes the short word apart', () => {
    expect(tokenize("L'amore c'è, perché dell'estate").map((t) => t.text)).toEqual(["L'", 'amore', "c'", 'è', 'perché', "dell'", 'estate'])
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

  it('talks about Italian and Rome', () => {
    const texts = [caravanInvite('x'), appInvite('x'), postcardCard({ name: 'Olinda', icon: '🎭', landmark: 'x', number: 3 }).text]
    for (const t of texts) {
      expect(t).toContain('italiano')
      expect(t).not.toMatch(/inglês|Nova York/)
    }
  })
})

describe('Reforço sob medida', () => {
  it('suggests one round per topic, with the sentences of the cards', () => {
    const now = new Date('2026-12-25T12:00:00Z')
    const verb = a1.find((s) => s.examples.some((e) => topicOfMistake('conjugation', s.lemma, e.answer) === 'presente-irregolare') && s.pos === 'verb')!
    const example = verb.examples.find((e) => topicOfMistake('conjugation', verb.lemma, e.answer) === 'presente-irregolare')!
    const reviews = [1, 1, 2, 2, 3].map((d) => ({ at: new Date(+now - d * 86400000), errorKind: 'conjugation' as const, correct: false, exam: false, senseId: verb.id, expected: example.answer }))
    expect(grammarBoosts(formMistakes(reviews, []), [], now)).toEqual([{ kind: 'conjugation', topic: 'presente-irregolare', count: 5 }])
    const sentences = ownSentences('conjugation', [verb.id], new Map(a1.map((s) => [s.id, s])), 'presente-irregolare')
    expect(sentences.length).toBeGreaterThan(0)
    const round = ownRound('conjugation', sentences, Math.random, 'presente-irregolare')
    expect(round).toHaveLength(10)
    expect(round.every((q) => q.text.includes('____'))).toBe(true)
  })

  it('accepts accents in the own sentence', () => {
    expect(usesWord('Vivo in città.', ['città'])).toBe(true)
    expect(usesWord('Dormo in spiaggia.', ['città'])).toBe(false)
  })
})

describe('shop, crowns and panel', () => {
  it('sells three themed dictations of 20 sentences', () => {
    expect(dictationPacks.map((p) => p.id)).toEqual(['it:dict:airport', 'it:dict:restaurant', 'it:dict:hotel'])
    expect(dictationPacks.map(dictationPackSlug)).toEqual(['airport', 'restaurant', 'hotel'])
    for (const p of dictationPacks) {
      expect(p.sentences).toHaveLength(20)
      for (const s of p.sentences) expect(s.text + s.pt).not.toMatch(/[0-9"“”«»]/)
    }
    expect(new Set(dictationPacks.flatMap((p) => p.sentences.map((s) => s.text))).size).toBe(60)
  })

  it('counts the Chi sono?: its voucher, its six decks in the crowns and the part of the panel', () => {
    expect(FEATURE_VOUCHERS.map((v) => v.feature)).toEqual(['radio', 'whoami'])
    const tests = crownTests({ route: routeCities(), attempts: [], lessons: [], packs: [] })
    expect(tests.filter((t) => t.id.startsWith('whoami-deck:'))).toHaveLength(6)
    expect(platinumGroups(tests, []).find((g) => g.id === 'whoami')?.name).toBe('Baralhos do Chi sono?')
    const trip = tripState([], 'zero')
    trip.beaten = new Set(featuresInOrder().map((f) => f.opens).filter((m) => m !== 'customs:B1'))
    expect(nextFeature(trip)?.name).toBe('Chi sono?')
  })
})

describe('manual', () => {
  it('changes only words that the manual really has', () => {
    for (const [id, edits] of Object.entries(ITALIAN_EDITS)) for (const [from] of edits) expect(topicsSource.includes(from), `${id}: ${from}`).toBe(true)
  })

  // The card does show the word in English.
  it('never says inglês nor the English name of the 🕵️ game', () => {
    const topics = MANUAL.flatMap((g) => g.topics)
    const found = topics.flatMap((t) => [...t.bullets, ...(t.sections ?? []).flatMap((s) => s.bullets)].filter((b) => /inglês|espanhol|Nova York|Tio Sam|Who am I|Em preparo/.test(b.replace('a palavra em inglês, ', ''))).map((b) => `${t.id}: ${b}`))
    expect(found).toEqual([])
  })
})
