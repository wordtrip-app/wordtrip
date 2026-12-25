import { describe, expect, it, vi } from 'vitest'

// The language is read once, when language.ts loads.
vi.hoisted(() => {
  const store: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'es' }
  globalThis.localStorage = { getItem: (k: string) => store[k] ?? null, setItem: () => {}, removeItem: () => {} } as unknown as Storage
})

import topicsSource from '../../manual/topics.ts?raw'
import { phases } from '../index.ts'
import { SPANISH_ANCHORS } from './anchorsA1.ts'
import { spanishIpa } from './ipa.ts'
import { guessGender } from './forms.ts'
import { loadSpanishData, pickSpanishLemma, spanishDictionary } from '../../dictionary/spanish.ts'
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
import { SPANISH_EDITS } from '../../manual/spanish.ts'
import type { ExplorerEntry } from '../../db/db.ts'
import { synonymPt } from '../wordPt.ts'

// A slice of the offline dictionary, with the entries that make these words tricky.
loadSpanishData({
  v: 1,
  synsets: [['n', 'Sustantivo.', '', []], ['v', 'Verbo.', '', []]],
  lemmas: { camión: [0], frontera: [0], bombero: [0], incendio: [0], casa: [0], casas: [0], vacaciones: [0], vino: [0], cruzar: [1], apagar: [1], casar: [1], taquilla: [0], alfombra: [0], enseña: [0] },
  forms: { casas: ['casa', 'casar'], bomberos: 'bombero', cruzó: 'cruzar', apagaron: 'apagar', vino: 'venir', enseña: 'enseñar', hablando: 'hablar' },
  pt: { alfombra: 'tapete' },
})

const a1 = phases.filter((p) => p.cefr === 'A1').flatMap((p) => p.senses)
const plain = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

describe('anchors', () => {
  it('has one for each of the 600 A1 words, starting with the word', () => {
    expect(Object.keys(SPANISH_ANCHORS).sort()).toEqual(a1.map((s) => s.id).sort())
    for (const s of a1) expect(plain(SPANISH_ANCHORS[s.id]).startsWith(plain(s.lemma)), s.id).toBe(true)
  })
})

describe('own words (Diário)', () => {
  it('finds the word in a sentence, whatever its form', () => {
    expect(makeGap('Ayer hablé con mi abuela.', 'hablar')).toEqual({ text: 'Ayer ____ con mi abuela.', answer: 'hablé' })
    expect(makeGap('Compré unas luces nuevas.', 'luz')?.answer).toBe('luces')
    expect(makeGap('Te echo de menos.', 'echar de menos')?.answer).toBe('echo de menos')
    expect(makeGap('El niño está cansado.', 'niño')?.answer).toBe('niño')
    // The word itself wins over another word's form.
    expect(makeGap('El coche para para subir gente.', 'para')?.text).toBe('El coche ____ para subir gente.')
    expect(makeGap('Hoy hace sol.', 'lluvia')).toBeNull()
  })

  it('guesses the gender of a noun and gives every word its IPA', () => {
    expect(['ventana', 'canción', 'ciudad', 'costumbre'].map(guessGender)).toEqual(['f', 'f', 'f', 'f'])
    expect(['libro', 'problema', 'viaje', 'mapa', 'día'].map(guessGender)).toEqual(['m', 'm', 'm', 'm', 'm'])
    const base = newSkeleton('taquilla', '', [], 'US')
    expect(withPos(base, 'noun').gender).toBe('f')
    expect(withPos(base, 'verb').forms).toBeUndefined()
    const custom = { lemma: 'cerveza', pos: 'noun', gender: 'f', definition: 'Bebida.', translationPt: 'cerveja', sentences: [] }
    const sense = senseOfEntry({ id: 1, word: 'cerveza', status: 'ready', custom } as unknown as ExplorerEntry)!
    expect(sense.ipaUS).toBe(spanishIpa('cerveza', 'latin'))
    expect(sense.ipaUK).toBe(spanishIpa('cerveza', 'spain'))
    expect(sense.gender).toBe('f')
  })

  it('translates a synonym with the offline dictionary', () => {
    expect(synonymPt('alfombra', 'noun')).toBeTruthy()
  })
})

describe('Passeio', () => {
  it('suggests the base form of the words of a text, without the little words', () => {
    const analysis = analyzeText('El camión cruzó la frontera. ¿Dónde están las casas? Los bomberos apagaron el incendio.', {
      resolve: (w) => spanishDictionary().resolve(w), lightOf: () => undefined, routeSenseOf: () => undefined,
    })
    const lemmas = analysis.candidates.map((w) => w.lemma)
    expect(lemmas).toEqual(expect.arrayContaining(['camión', 'cruzar', 'frontera', 'casa', 'bombero', 'apagar', 'incendio']))
    expect(lemmas).not.toContain('el')
    expect(lemmas).not.toContain('estar')
  })

  it('keeps words that only look like a plural or a form', () => {
    const lemma = (w: string) => pickSpanishLemma(w, spanishDictionary().resolve(w))
    expect(lemma('casas')).toBe('casa')
    expect(lemma('vacaciones')).toBe('vacaciones')
    expect(lemma('hablando')).toBe('hablar')
    expect(lemma('vino')).toBe('vino')
    // A form of a course word wins over a rare word written the same.
    expect(lemma('enseña')).toBe('enseñar')
  })
})

describe('Rádio', () => {
  it('has the genres of the Spanish-speaking countries, with one icon each', () => {
    expect(new Set(GENRES.map((g) => g.icon)).size).toBe(GENRES.length)
    expect(new Set(GENRES.map((g) => g.id)).size).toBe(GENRES.length)
    expect(GENRES.map((g) => g.id)).toEqual(expect.arrayContaining(['salsa', 'tango', 'flamenco', 'ranchera', 'other']))
  })

  it('keeps accents and ñ inside the words', () => {
    expect(tokenize('Mañana volveré').map((t) => (typeof t === 'string' ? t : t.text)).join('')).toContain('Mañana')
    expect(JSON.stringify(tokenize('Mañana volveré'))).toContain('volveré')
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

  it('talks about Spanish and Toledo', () => {
    const texts = [caravanInvite('x'), appInvite('x'), postcardCard({ name: 'Olinda', icon: '🎭', landmark: 'x', number: 3 }).text]
    for (const t of texts) {
      expect(t).toContain('espanhol')
      expect(t).not.toMatch(/inglês|Nova York/)
    }
  })
})

describe('Reforço sob medida', () => {
  it('finds the Gramática topic of each mistake', () => {
    expect(topicOfMistake('conjugation', 'hablar', 'hablo')).toBe('presente')
    expect(topicOfMistake('conjugation', 'tener', 'tienes')).toBe('presente-irregular')
    expect(topicOfMistake('conjugation', 'comer', 'comí')).toBe('preterito')
    expect(topicOfMistake('conjugation', 'comer', 'comido')).toBe('perfecto')
    expect(topicOfMistake('conjugation', 'comer', 'comer')).toBe('ir-a')
    expect(topicOfMistake('agreement', 'mucho', 'mucha')).toBe('gender')
    expect(topicOfMistake('agreement', 'mucho', 'muchos')).toBe('plural')
    expect(topicOfMistake('agreement', 'bueno', 'buen')).toBe('apocope')
    expect(topicOfMistake('accent', 'estar', 'está')).toBeUndefined()
    expect(ERROR_KINDS.accent.form).toBe(true)
  })

  it('suggests one round per topic, with the sentences of the cards', () => {
    const now = new Date('2026-12-25T12:00:00Z')
    const verb = a1.find((s) => s.examples.some((e) => topicOfMistake('conjugation', s.lemma, e.answer) === 'presente-irregular') && s.pos === 'verb')!
    const example = verb.examples.find((e) => topicOfMistake('conjugation', verb.lemma, e.answer) === 'presente-irregular')!
    const reviews = [1, 1, 2, 2, 3].map((d) => ({ at: new Date(+now - d * 86400000), errorKind: 'conjugation' as const, correct: false, exam: false, senseId: verb.id, expected: example.answer }))
    expect(grammarBoosts(formMistakes(reviews, []), [], now)).toEqual([{ kind: 'conjugation', topic: 'presente-irregular', count: 5 }])
    const sentences = ownSentences('conjugation', [verb.id], new Map(a1.map((s) => [s.id, s])), 'presente-irregular')
    expect(sentences.length).toBeGreaterThan(0)
    const round = ownRound('conjugation', sentences, Math.random, 'presente-irregular')
    expect(round).toHaveLength(10)
    expect(round.every((q) => q.text.includes('____'))).toBe(true)
  })

  it('accepts accents in the own sentence', () => {
    expect(usesWord('Mañana voy a la montaña.', ['montaña'])).toBe(true)
    expect(usesWord('Mañana voy a la playa.', ['montaña'])).toBe(false)
  })
})

describe('shop, crowns and panel', () => {
  it('sells three themed dictations of 20 sentences', () => {
    expect(dictationPacks.map((p) => p.id)).toEqual(['es:dict:airport', 'es:dict:restaurant', 'es:dict:hotel'])
    expect(dictationPacks.map(dictationPackSlug)).toEqual(['airport', 'restaurant', 'hotel'])
    for (const p of dictationPacks) {
      expect(p.sentences).toHaveLength(20)
      for (const s of p.sentences) expect(s.text + s.pt).not.toMatch(/[0-9"“”«»]/)
    }
    expect(new Set(dictationPacks.flatMap((p) => p.sentences.map((s) => s.text))).size).toBe(60)
  })

  it('counts the ¿Quién soy?: its voucher, its six decks in the crowns and the part of the panel', () => {
    expect(FEATURE_VOUCHERS.map((v) => v.feature)).toEqual(['radio', 'whoami'])
    const tests = crownTests({ route: routeCities(), attempts: [], lessons: [], packs: [] })
    expect(tests.filter((t) => t.id.startsWith('whoami-deck:'))).toHaveLength(6)
    expect(platinumGroups(tests, []).find((g) => g.id === 'whoami')?.name).toBe('Baralhos do ¿Quién soy?')
    const trip = tripState([], 'zero')
    trip.beaten = new Set(featuresInOrder().map((f) => f.opens).filter((m) => m !== 'customs:B1'))
    expect(nextFeature(trip)?.name).toBe('¿Quién soy?')
  })
})

describe('manual', () => {
  it('changes only words that the manual really has', () => {
    for (const [id, edits] of Object.entries(SPANISH_EDITS)) for (const [from] of edits) expect(topicsSource.includes(from), `${id}: ${from}`).toBe(true)
  })

  it('never says inglês nor the English name of the 🕵️ game', () => {
    const topics = MANUAL.flatMap((g) => g.topics)
    const found = topics.flatMap((t) => [...t.bullets, ...(t.sections ?? []).flatMap((s) => s.bullets)].filter((b) => /inglês|Nova York|Tio Sam|Who am I/.test(b)).map((b) => `${t.id}: ${b}`))
    expect(found).toEqual([])
  })
})
